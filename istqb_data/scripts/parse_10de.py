"""Parser for 10De Vietnamese-explained ISTQB CTFL practice exams."""

from __future__ import annotations

import pathlib
import re
from typing import Any

import pymupdf

from common import join_wrapped_lines, make_question, save_pixmap_image


Q_HEADER_RE = re.compile(r"^Câu\s+(bổ\s+sung\s+)?(\d+)\b(.*)$", re.I)


def parse_10de_pdf(pdf_path: pathlib.Path, de_num: int) -> list[dict[str, Any]]:
    """Parse one 10De PDF containing questions, options, answers, explanations, and knowledge tags."""
    doc = pymupdf.open(pdf_path)

    lines: list[tuple[int, float, str]] = []
    page_imgs: dict[int, list[dict[str, Any]]] = {}
    anchors: list[dict[str, Any]] = []

    for pno in range(len(doc)):
        page = doc[pno]
        imgs = []
        for im in page.get_image_info(xrefs=True):
            if im.get("xref", 0) <= 0:
                continue
            bbox = im["bbox"]
            imgs.append({"xref": im["xref"], "y": (bbox[1] + bbox[3]) / 2.0, "bbox": bbox})
        imgs.sort(key=lambda x: x["y"])
        page_imgs[pno] = imgs

        d = page.get_text("dict")
        for blk in d.get("blocks", []):
            if blk.get("type") != 0:
                continue
            for ln in blk.get("lines", []):
                txt = "".join(sp.get("text", "") for sp in ln.get("spans", [])).strip()
                if not txt:
                    continue
                # Skip standalone page numbers at very bottom
                if re.fullmatch(r"\d+", txt) and ln["bbox"][1] > page.rect.height - 50:
                    continue
                y = (ln["bbox"][1] + ln["bbox"][3]) / 2.0
                lines.append((pno, y, txt))
                m = Q_HEADER_RE.match(txt)
                if m:
                    is_bonus = bool(m.group(1))
                    num = m.group(2)
                    qlabel = f"BS{num}" if is_bonus else num
                    anchors.append({
                        "qnum": qlabel,
                        "is_bonus": is_bonus,
                        "line_idx": len(lines) - 1,
                        "pno": pno,
                        "y": y,
                        "trailing": m.group(3).strip(),
                    })

    records: list[dict[str, Any]] = []
    seen_qnums: dict[str, int] = {}
    for idx, anc in enumerate(anchors):
        raw_qnum = anc["qnum"]
        seen_qnums[raw_qnum] = seen_qnums.get(raw_qnum, 0) + 1
        qnum = raw_qnum if seen_qnums[raw_qnum] == 1 else f"{raw_qnum}-{seen_qnums[raw_qnum]}"
        start_li = anc["line_idx"] + 1
        end_li = anchors[idx + 1]["line_idx"] if idx + 1 < len(anchors) else len(lines)
        q_lines = [t for _, _, t in lines[start_li:end_li]]
        if anc["trailing"]:
            q_lines = [anc["trailing"]] + q_lines

        # Extract images in span
        p_start, y_start = anc["pno"], anc["y"]
        if idx + 1 < len(anchors):
            p_end, y_end = anchors[idx + 1]["pno"], anchors[idx + 1]["y"]
        else:
            p_end, y_end = len(doc) - 1, 1e9

        q_imgs: list[str] = []
        img_idx = 0
        for pno in range(p_start, p_end + 1):
            lo_y = y_start if pno == p_start else -1e9
            hi_y = y_end if pno == p_end else 1e9
            for im in page_imgs.get(pno, []):
                if lo_y <= im["y"] < hi_y:
                    img_idx += 1
                    q_imgs.append(save_pixmap_image(doc, im["xref"], f"de_{de_num:02d}_q{qnum}_img{img_idx}"))

        # Split by 'Đáp án:', 'Giải thích:', 'Kiến thức:'
        da_idx = next((i for i, t in enumerate(q_lines) if re.match(r"^Đáp án\s*:", t)), None)
        gt_idx = next((i for i, t in enumerate(q_lines) if re.match(r"^Giải thích\s*:", t)), None)
        kt_idx = next((i for i, t in enumerate(q_lines) if re.match(r"^Kiến thức\s*:", t)), None)

        pre_da = q_lines[:da_idx] if da_idx is not None else q_lines
        da_line = q_lines[da_idx] if da_idx is not None else ""
        gt_lines = q_lines[gt_idx:kt_idx] if (gt_idx is not None and kt_idx is not None) else (q_lines[gt_idx:] if gt_idx is not None else [])
        kt_lines = q_lines[kt_idx:] if kt_idx is not None else []

        # Parse correct answers from 'Đáp án: b' or 'Đáp án: a, c'
        ans_val = re.sub(r"^Đáp án\s*:\s*", "", da_line).strip()
        correct_answers = re.findall(r"\b([a-e])\b", ans_val.lower())

        # Parse options inside pre_da
        opt_start = next((i for i, t in enumerate(pre_da) if re.match(r"^a[.)]\s*", t)), None)
        if opt_start is not None:
            stem_lines = pre_da[:opt_start]
            opt_lines = pre_da[opt_start:]
        else:
            stem_lines = pre_da
            opt_lines = []

        options: list[dict[str, Any]] = []
        cur_k = None
        cur_buf: list[str] = []
        for t in opt_lines:
            mo = re.match(r"^([a-e])[.)]\s*(.*)$", t)
            if mo:
                if cur_k is not None:
                    options.append({"key": cur_k, "text": join_wrapped_lines("\n".join(cur_buf)), "image": None})
                cur_k = mo.group(1)
                cur_buf = [mo.group(2)] if mo.group(2) else []
            else:
                if cur_k is not None:
                    cur_buf.append(t)
        if cur_k is not None:
            options.append({"key": cur_k, "text": join_wrapped_lines("\n".join(cur_buf)), "image": None})

        expl_vi = join_wrapped_lines("\n".join(gt_lines))
        expl_vi = re.sub(r"^Giải thích\s*:\s*", "", expl_vi).strip()
        knowledge = join_wrapped_lines("\n".join(kt_lines))
        knowledge = re.sub(r"^Kiến thức\s*:\s*", "", knowledge).strip()

        chapter = None
        cm = re.search(r"Chương\s+(\d+)", knowledge, re.I)
        if cm:
            chapter = f"Chapter {cm.group(1)}"
        lo = None
        mlo = re.search(r"(?:mục\s+)?(\d+\.\d+\.\d+)", knowledge, re.I)
        if mlo:
            lo = f"FL-{mlo.group(1)}"

        # Detect language (mostly English questions with Vietnamese explanations)
        rec = make_question(
            qid=f"de{de_num:02d}-{qnum.lower()}",
            source_exam=f"de_{de_num:02d}",
            source_label=f"Đề thi thử ISTQB CTFL – Đề {de_num}",
            source_files=[pdf_path.name],
            question_number=qnum,
            is_appendix=anc["is_bonus"],
            language="en",
            question=join_wrapped_lines("\n".join(stem_lines)),
            tables=[],
            images=q_imgs,
            options=options,
            select_count=max(1, len(correct_answers)),
            correct_answers=correct_answers,
            explanation=None,
            explanation_vi=expl_vi or None,
            explanation_images=[],
            learning_objective=lo,
            k_level=None,
            chapter=chapter,
            knowledge=knowledge or None,
            points=1,
        )
        records.append(rec)

    print(f"[10De Đề {de_num:02d}] questions={len(records)}, with_answer={sum(1 for r in records if r['correct_answers'])}")
    return records


def extract_10de(root: pathlib.Path) -> list[dict[str, Any]]:
    """Extract all 10De practice exam PDFs sorted numerically 1..10."""
    de_dir = root / "10De" / "10De"
    files = list(de_dir.glob("*.pdf"))

    def _num(p: pathlib.Path) -> int:
        m = re.search(r"Đề\s+(\d+)", p.name)
        return int(m.group(1)) if m else 999

    files.sort(key=_num)
    out: list[dict[str, Any]] = []
    for p in files:
        out.extend(parse_10de_pdf(p, _num(p)))
    return out
