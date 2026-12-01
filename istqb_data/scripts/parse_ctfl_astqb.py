"""Parser for ASTQB CTFL v4.0.1 Sample Exams #3 and #4."""

from __future__ import annotations

import pathlib
import re
from typing import Any

import pymupdf

from common import clean_table, join_wrapped_lines, make_question, save_pixmap_image


ASTQB_LOGO_SIZES = {(386, 92), (1002, 238)}

CHROME_RE = re.compile(
    r"^(?:"
    r"-\s*\d+\s*-|"
    r"Copyright ASTQB,|"
    r"All Rights Reserved|"
    r"ISTQB Foundation Level v4\.0\.1\s+Sample Exam #\d+\s+(?:Answers|Questions)"
    r")$",
    re.I,
)


def parse_astqb_exam(ans_pdf: pathlib.Path, q_pdf: pathlib.Path, sample_num: str) -> list[dict[str, Any]]:
    """Parse ASTQB Sample Exam #3 or #4 primarily from Answers PDF (which contains Q + Options + Answer + Rationale + LO)."""
    doc = pymupdf.open(ans_pdf)
    q_doc = pymupdf.open(q_pdf)

    lines: list[tuple[int, float, str]] = []
    page_imgs: dict[int, list[dict[str, Any]]] = {}
    page_tabs: dict[int, list[dict[str, Any]]] = {}

    for pno in range(1, len(doc)):  # skip cover page 0
        page = doc[pno]
        imgs = []
        for im in page.get_image_info(xrefs=True):
            w, h = im.get("width", 0), im.get("height", 0)
            if (w, h) in ASTQB_LOGO_SIZES or im.get("xref", 0) <= 0:
                continue
            bbox = im["bbox"]
            imgs.append({"xref": im["xref"], "y": (bbox[1] + bbox[3]) / 2.0, "bbox": bbox})
        imgs.sort(key=lambda x: x["y"])
        page_imgs[pno] = imgs

        tabs = []
        for t in page.find_tables().tables:
            rows = clean_table(t.extract())
            if rows:
                bbox = t.bbox
                tabs.append({"rows": rows, "y": (bbox[1] + bbox[3]) / 2.0, "bbox": bbox})
        page_tabs[pno] = tabs

        d = page.get_text("dict")
        for blk in d.get("blocks", []):
            if blk.get("type") != 0:
                continue
            for ln in blk.get("lines", []):
                txt = "".join(sp.get("text", "") for sp in ln.get("spans", [])).strip()
                if not txt or CHROME_RE.match(txt):
                    continue
                y = (ln["bbox"][1] + ln["bbox"][3]) / 2.0
                lines.append((pno, y, txt))

    # Sequential question anchoring (1..40) so inner numbered lists '1. ... 2. ...' never split a question!
    expected_q = 1
    anchors: list[dict[str, Any]] = []
    for idx, (pno, y, txt) in enumerate(lines):
        m = re.match(rf"^#?{expected_q}\.\s*(.*)$", txt)
        if m:
            anchors.append({
                "num": str(expected_q),
                "line_idx": idx,
                "pno": pno,
                "y": y,
                "first_text": m.group(1),
            })
            expected_q += 1

    records: list[dict[str, Any]] = []
    for idx, anc in enumerate(anchors):
        qnum = anc["num"]
        start_li = anc["line_idx"]
        end_li = anchors[idx + 1]["line_idx"] if idx + 1 < len(anchors) else len(lines)
        q_lines = lines[start_li:end_li]

        # Replace first line text without 'N.' prefix
        processed_lines: list[tuple[int, float, str]] = []
        for j, (pno, y, txt) in enumerate(q_lines):
            if j == 0:
                if anc["first_text"]:
                    processed_lines.append((pno, y, anc["first_text"]))
            else:
                processed_lines.append((pno, y, txt))

        # Locate answer marker line: e.g., "A is correct.", "a is correct.", "A is the correct..."
        ans_idx = None
        correct_answers: list[str] = []
        for j, (_, _, txt) in enumerate(processed_lines):
            ma = re.match(r"^([a-dA-D](?:\s*(?:,|and)\s*[a-dA-D])*)\s+(?:is|are)\s+(?:the\s+)?correct\b", txt)
            if ma:
                ans_idx = j
                correct_answers = re.findall(r"[a-d]", ma.group(1).lower())
                break
        # Fallback if a question uses a different phrasing (e.g., "D is a project risk.")
        if ans_idx is None:
            last_opt_idx = max(
                (j for j, (_, _, txt) in enumerate(processed_lines) if re.match(r"^[a-d]\.\s*", txt)),
                default=-1,
            )
            for j, (_, _, txt) in enumerate(processed_lines):
                if j <= last_opt_idx:
                    continue
                ma = re.match(r"^(?:Correct\s+answer(?:\s+is)?[:\s]+)?([A-D])\s+(?:is|are)\b", txt)
                if ma:
                    ans_idx = j
                    correct_answers = [ma.group(1).lower()]
                    break

        if ans_idx is not None:
            pre_ans = processed_lines[:ans_idx]
            post_ans = processed_lines[ans_idx:]
            ans_pno, ans_y, _ = processed_lines[ans_idx]
        else:
            pre_ans = processed_lines
            post_ans = []
            ans_pno, ans_y = processed_lines[-1][0], 1e9

        # Split pre_ans into stem and options a., b., c., d.
        opt_start = None
        opt_positions: list[tuple[str, int, float]] = []
        for j, (pno, y, txt) in enumerate(pre_ans):
            if re.match(r"^a\.\s*", txt):
                opt_start = j
                break

        if opt_start is not None:
            stem_lines = [t for _, _, t in pre_ans[:opt_start]]
            opt_raw = pre_ans[opt_start:]
        else:
            stem_lines = [t for _, _, t in pre_ans]
            opt_raw = []

        options: list[dict[str, Any]] = []
        cur_k = None
        cur_buf: list[str] = []
        for pno, y, txt in opt_raw:
            mo = re.match(r"^([a-d])\.\s*(.*)$", txt)
            if mo:
                if cur_k is not None:
                    options.append({"key": cur_k, "text": join_wrapped_lines("\n".join(cur_buf)), "image": None})
                cur_k = mo.group(1)
                cur_buf = [mo.group(2)] if mo.group(2) else []
                opt_positions.append((cur_k, pno, y))
            else:
                if cur_k is not None:
                    cur_buf.append(txt)
        if cur_k is not None:
            options.append({"key": cur_k, "text": join_wrapped_lines("\n".join(cur_buf)), "image": None})

        # Extract explanation + LO + K-level from post_ans
        expl_raw = join_wrapped_lines("\n".join(t for _, _, t in post_ans))
        lo = None
        k_level = None
        chapter = None
        mlo = re.search(r"(FL[\s\-]+\d+\.\d+\.\d+)\s*\((K\d)\)", expl_raw)
        if mlo:
            lo = re.sub(r"\s+", "-", mlo.group(1).strip())
            lo = re.sub(r"-+", "-", lo)
            k_level = mlo.group(2)
            cm = re.match(r"FL-(\d+)\.", lo)
            if cm:
                chapter = f"Chapter {cm.group(1)}"

        # Associate images & tables by (pno, y) span
        p_start, y_start = anc["pno"], anc["y"]
        if idx + 1 < len(anchors):
            p_end, y_end = anchors[idx + 1]["pno"], anchors[idx + 1]["y"]
        else:
            p_end, y_end = len(doc) - 1, 1e9

        q_imgs: list[str] = []
        expl_imgs: list[str] = []
        q_tables: list[list[list[str]]] = []

        # Collect candidate images in span
        span_imgs: list[tuple[int, float, int]] = []
        for pno in range(p_start, p_end + 1):
            lo_y = y_start if pno == p_start else -1e9
            hi_y = y_end if pno == p_end else 1e9
            for im in page_imgs.get(pno, []):
                if lo_y <= im["y"] < hi_y:
                    span_imgs.append((pno, im["y"], im["xref"]))
            for tb in page_tabs.get(pno, []):
                if lo_y <= tb["y"] < hi_y:
                    q_tables.append(tb["rows"])

        # Check if options have empty text and match span_imgs (e.g. Sample 4 Q27 option diagrams)
        empty_opts = [o for o in options if not o["text"].strip()]
        pre_ans_imgs = [(p, y, xr) for (p, y, xr) in span_imgs if (p, y) < (ans_pno, ans_y)]
        post_ans_imgs = [(p, y, xr) for (p, y, xr) in span_imgs if (p, y) >= (ans_pno, ans_y)]

        if empty_opts and len(pre_ans_imgs) == len(empty_opts) == len(options):
            for o, (_, _, xr) in zip(options, pre_ans_imgs):
                o["image"] = save_pixmap_image(doc, xr, f"ctfl4_s{sample_num}_q{qnum}_opt_{o['key']}")
        else:
            for c_idx, (_, _, xr) in enumerate(pre_ans_imgs, 1):
                q_imgs.append(save_pixmap_image(doc, xr, f"ctfl4_s{sample_num}_q{qnum}_img{c_idx}"))

        for c_idx, (_, _, xr) in enumerate(post_ans_imgs, 1):
            expl_imgs.append(save_pixmap_image(doc, xr, f"ctfl4_s{sample_num}_q{qnum}_expl_img{c_idx}"))

        rec = make_question(
            qid=f"ctfl4-s{sample_num}-{qnum}",
            source_exam=f"ctfl_4_0_1_sample_{sample_num}",
            source_label=f"ISTQB CTFL v4.0.1 ASTQB Sample Exam #{sample_num}",
            source_files=[q_pdf.name, ans_pdf.name],
            question_number=qnum,
            is_appendix=False,
            language="en",
            question=join_wrapped_lines("\n".join(stem_lines)),
            tables=q_tables,
            images=q_imgs,
            options=options,
            select_count=max(1, len(correct_answers)),
            correct_answers=correct_answers,
            explanation=expl_raw,
            explanation_images=expl_imgs,
            learning_objective=lo,
            k_level=k_level,
            chapter=chapter,
            points=1,
        )
        records.append(rec)

    print(f"[CTFL 4.0.1 #{sample_num}] questions={len(records)}, with_answer={sum(1 for r in records if r['correct_answers'])}")
    return records


def extract_ctfl_astqb(root: pathlib.Path) -> list[dict[str, Any]]:
    """Extract ASTQB CTFL 4.0.1 Sample Exam #3 and #4."""
    out: list[dict[str, Any]] = []
    for n in ["3", "4"]:
        qf = root / f"CTFL-4.0.1_Sample-Questions-{n}.pdf"
        af = root / f"CTFL-4.0.1_Sample-Answers-{n}.pdf"
        out.extend(parse_astqb_exam(af, qf, n))
    return out
