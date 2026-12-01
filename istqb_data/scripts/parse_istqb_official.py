"""Parser for Official ISTQB CTFL v4.0 Sample Exams A, B, C, D."""

from __future__ import annotations

import pathlib
import re
from typing import Any

import pymupdf

from common import clean_table, clean_text, join_wrapped_lines, make_question, save_pixmap_image


LOGO_SIZES = {(141, 129), (458, 421)}

HEADER_FOOTER_RE = re.compile(
    r"^(?:"
    r"Certified Tester,\s*Foundation Level|"
    r"Sample Exams?\s+set\s+[A-D]|"
    r"Sample Exam\s*[–-]\s*(?:Questions|Answers)|"
    r"Version\s+\d+\.\d+|"
    r"Page\s+\d+\s+of\s+\d+|"
    r"Release(?:\s+[A-Za-z]+\s+\d+,\s*\d{4})?|"
    r"(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},\s*\d{4}|"
    r"©\s*International Software Testing Qualifications Board"
    r")$",
    re.I,
)


def strip_page_chrome(text: str) -> str:
    """Remove repeating ISTQB page headers and footers."""
    lines = []
    for ln in text.splitlines():
        s = ln.strip()
        if HEADER_FOOTER_RE.match(s):
            continue
        lines.append(ln)
    return "\n".join(lines)


def _find_questions_start_page(doc: pymupdf.Document) -> int:
    """Return 0-based page index where 'Questions' body starts (skipping TOC)."""
    for i, page in enumerate(doc):
        if i < 4:
            continue
        txt = strip_page_chrome(page.get_text("text"))
        if re.search(r"(?m)^Questions\s*$", txt) or (
            re.search(r"(?m)^Question #1\s*\(", txt) and "Table of Contents" not in txt and "...." not in txt
        ):
            return i
    return 6


def _is_option_table(rows: list[list[str]], options: list[dict[str, Any]]) -> bool:
    """Heuristic: check if a PyMuPDF table is merely wrapping the a)-d) options or matching text."""
    if not rows:
        return False
    flat = " ".join(" ".join(r) for r in rows).strip()
    opt_texts = [o["text"] for o in options if o.get("text")]
    if not opt_texts:
        return False
    hits = sum(1 for ot in opt_texts if len(ot) > 12 and ot[:20] in flat)
    return hits >= 2


def parse_questions_pdf(q_path: pathlib.Path, exam_key: str) -> dict[str, dict[str, Any]]:
    """Parse all questions (#1..#40, #A1..#A26) from an ISTQB Questions PDF."""
    doc = pymupdf.open(q_path)
    start_p = _find_questions_start_page(doc)

    # Collect ordered lines with (page_idx, y_pos, text) and also page tables/images
    anchors: list[dict[str, Any]] = []
    page_items: dict[int, dict[str, Any]] = {}
    full_lines: list[tuple[int, float, str]] = []

    q_header_re = re.compile(r"^Question #(A?\d+)\s*\((\d+)\s*Points?\)\s*$")

    for pno in range(start_p, len(doc)):
        page = doc[pno]
        # Collect non-logo images with y-center
        imgs = []
        for im in page.get_image_info(xrefs=True):
            w, h = im.get("width", 0), im.get("height", 0)
            if (w, h) in LOGO_SIZES or im.get("xref", 0) <= 0:
                continue
            bbox = im["bbox"]
            imgs.append({"xref": im["xref"], "y": (bbox[1] + bbox[3]) / 2.0, "bbox": bbox})
        # Collect tables with y-center
        tabs = []
        for t in page.find_tables().tables:
            rows = clean_table(t.extract())
            if rows:
                bbox = t.bbox
                tabs.append({"rows": rows, "y": (bbox[1] + bbox[3]) / 2.0, "bbox": bbox})
        page_items[pno] = {"images": imgs, "tables": tabs}

        # Read text blocks in reading order with y-coords
        d = page.get_text("dict")
        for blk in d.get("blocks", []):
            if blk.get("type") != 0:
                continue
            for ln in blk.get("lines", []):
                ln_text = "".join(sp.get("text", "") for sp in ln.get("spans", [])).strip()
                if not ln_text or HEADER_FOOTER_RE.match(ln_text):
                    continue
                if ln_text in ("Questions", "Appendix: Additional Questions"):
                    continue
                y = (ln["bbox"][1] + ln["bbox"][3]) / 2.0
                full_lines.append((pno, y, ln_text))
                m = q_header_re.match(ln_text)
                if m:
                    anchors.append({
                        "num": m.group(1),
                        "points": int(m.group(2)),
                        "line_idx": len(full_lines) - 1,
                        "pno": pno,
                        "y": y,
                    })

    parsed: dict[str, dict[str, Any]] = {}
    for idx, anc in enumerate(anchors):
        start_li = anc["line_idx"] + 1
        end_li = anchors[idx + 1]["line_idx"] if idx + 1 < len(anchors) else len(full_lines)
        q_num = anc["num"]
        q_lines = full_lines[start_li:end_li]

        # Span for images & tables
        p_start, y_start = anc["pno"], anc["y"]
        if idx + 1 < len(anchors):
            p_end, y_end = anchors[idx + 1]["pno"], anchors[idx + 1]["y"]
        else:
            p_end, y_end = len(doc) - 1, 1e9

        q_imgs: list[str] = []
        raw_tabs: list[list[list[str]]] = []
        img_counter = 0
        for pno in range(p_start, p_end + 1):
            lo = y_start if pno == p_start else -1e9
            hi = y_end if pno == p_end else 1e9
            for im in page_items.get(pno, {}).get("images", []):
                if lo <= im["y"] < hi:
                    img_counter += 1
                    rel = save_pixmap_image(doc, im["xref"], f"istqb_{exam_key.lower()}_q{q_num}_img{img_counter}")
                    q_imgs.append(rel)
            for tb in page_items.get(pno, {}).get("tables", []):
                if lo <= tb["y"] < hi:
                    raw_tabs.append(tb["rows"])

        # Separate body text, options a)-d), and 'Select ONE/TWO options.'
        raw_text_lines = [t for _, _, t in q_lines]
        select_count = 1
        filtered_lines: list[str] = []
        for t in raw_text_lines:
            ms = re.match(r"^Select\s+(ONE|TWO|THREE|\d+)\s+options?\.?$", t, re.I)
            if ms:
                word = ms.group(1).upper()
                select_count = {"ONE": 1, "TWO": 2, "THREE": 3}.get(word, int(word) if word.isdigit() else 1)
                continue
            filtered_lines.append(t)

        # Find options starting with a) b) c) d) e)
        opt_start_idx = None
        for i, t in enumerate(filtered_lines):
            if re.match(r"^a\)\s*", t):
                opt_start_idx = i
                break

        if opt_start_idx is not None:
            stem_lines = filtered_lines[:opt_start_idx]
            opt_lines = filtered_lines[opt_start_idx:]
        else:
            stem_lines = filtered_lines
            opt_lines = []

        options: list[dict[str, Any]] = []
        cur_key = None
        cur_buf: list[str] = []
        for t in opt_lines:
            mo = re.match(r"^([a-e])\)\s*(.*)$", t)
            if mo:
                if cur_key is not None:
                    options.append({"key": cur_key, "text": join_wrapped_lines("\n".join(cur_buf)), "image": None})
                cur_key = mo.group(1)
                cur_buf = [mo.group(2)] if mo.group(2) else []
            else:
                if cur_key is not None:
                    cur_buf.append(t)
        if cur_key is not None:
            options.append({"key": cur_key, "text": join_wrapped_lines("\n".join(cur_buf)), "image": None})

        # Keep only genuine data tables (not option wrappers)
        kept_tables = [tb for tb in raw_tabs if not _is_option_table(tb, options)]

        parsed[q_num] = {
            "question_number": q_num,
            "is_appendix": q_num.startswith("A"),
            "points": anc["points"],
            "question": join_wrapped_lines("\n".join(stem_lines)),
            "options": options,
            "select_count": select_count,
            "tables": kept_tables,
            "images": q_imgs,
        }

    return parsed


def parse_answers_pdf(a_path: pathlib.Path, exam_key: str) -> dict[str, dict[str, Any]]:
    """Parse answers, rationales, LO, K-level, points, and answer images from Answers PDF."""
    doc = pymupdf.open(a_path)
    answers: dict[str, dict[str, Any]] = {}
    last_q: str | None = None

    # Find first page of detailed Answers table ('Explanation / Rationale')
    detail_start = 0
    for i, page in enumerate(doc):
        txt = page.get_text("text")
        if "Explanation / Rationale" in txt or "Explanation/Rationale" in txt:
            detail_start = i
            break

    # First pass: collect Answer Key table rows (before detail_start) as fallback
    key_map: dict[str, dict[str, Any]] = {}
    for i in range(0, detail_start):
        for t in doc[i].find_tables().tables:
            rows = t.extract()
            for r in rows:
                cells = [re.sub(r"\s+", " ", (c or "")).strip() for c in r]
                # Answer key tables often have 2 pairs of 5 columns (10 cols) or 5 cols
                for offset in (0, 5, 6):
                    if offset + 4 < len(cells):
                        qnum = cells[offset]
                        if re.fullmatch(r"A?\d+", qnum):
                            ans_raw = cells[offset + 1]
                            lo = cells[offset + 2]
                            kl = cells[offset + 3]
                            pts = cells[offset + 4]
                            key_map[qnum] = {
                                "correct_answers": [x.strip().lower() for x in re.split(r"[,;/\s]+", ans_raw) if x.strip()],
                                "lo": lo,
                                "k_level": kl,
                                "points": int(pts) if pts.isdigit() else 1,
                            }

    # Second pass: parse detailed Answers tables
    for pno in range(detail_start, len(doc)):
        page = doc[pno]
        # Check non-logo images on answer pages (e.g. Exam B p27)
        ans_imgs = []
        for im in page.get_image_info(xrefs=True):
            w, h = im.get("width", 0), im.get("height", 0)
            if (w, h) in LOGO_SIZES or im.get("xref", 0) <= 0:
                continue
            ans_imgs.append((im["xref"], (im["bbox"][1] + im["bbox"][3]) / 2.0))

        page_first_q = None
        page_qs: list[tuple[str, float]] = []

        for t in page.find_tables().tables:
            t_bbox = t.bbox
            for r in t.extract():
                cells = [(c or "").strip() for c in r]
                if not any(cells):
                    continue
                first = re.sub(r"\s+", "", cells[0])
                if first in ("QuestionNumber(#)", "Question", "") and len(cells) >= 3 and "Explanation" in cells[2]:
                    continue
                if re.fullmatch(r"A?\d+", first):
                    qnum = first
                    last_q = qnum
                    if page_first_q is None:
                        page_first_q = qnum
                    page_qs.append((qnum, t_bbox[1]))
                    ans_raw = cells[1] if len(cells) > 1 else ""
                    expl = cells[2] if len(cells) > 2 else ""
                    lo = re.sub(r"\s+", "", cells[3]) if len(cells) > 3 else ""
                    kl = re.sub(r"\s+", "", cells[4]) if len(cells) > 4 else ""
                    pts_str = re.sub(r"\s+", "", cells[5]) if len(cells) > 5 else "1"
                    answers[qnum] = {
                        "correct_answers": [x.strip().lower() for x in re.split(r"[,;/\s]+", ans_raw) if x.strip()],
                        "explanation": clean_text(expl),
                        "lo": lo or key_map.get(qnum, {}).get("lo", ""),
                        "k_level": kl or key_map.get(qnum, {}).get("k_level", ""),
                        "points": int(pts_str) if pts_str.isdigit() else 1,
                        "explanation_images": [],
                    }
                elif last_q and last_q in answers:
                    # Continuation row across page break
                    cont_expl = cells[2] if len(cells) > 2 and cells[2] else (cells[0] if cells[0] else "")
                    if cont_expl and "Explanation / Rationale" not in cont_expl:
                        answers[last_q]["explanation"] = (
                            answers[last_q]["explanation"] + "\n" + clean_text(cont_expl)
                        ).strip()
                    if len(cells) > 3 and cells[3] and not answers[last_q]["lo"]:
                        answers[last_q]["lo"] = re.sub(r"\s+", "", cells[3])
                    if len(cells) > 4 and cells[4] and not answers[last_q]["k_level"]:
                        answers[last_q]["k_level"] = re.sub(r"\s+", "", cells[4])

        # Associate any answer page images with the active question on that page
        if ans_imgs:
            target_q = page_qs[0][0] if page_qs else last_q
            if target_q and target_q in answers:
                for idx, (xref, _) in enumerate(ans_imgs, 1):
                    rel = save_pixmap_image(doc, xref, f"istqb_{exam_key.lower()}_ans_q{target_q}_img{idx}")
                    answers[target_q]["explanation_images"].append(rel)

    # Merge any missing from key_map
    for qnum, kv in key_map.items():
        if qnum not in answers:
            answers[qnum] = {
                "correct_answers": kv["correct_answers"],
                "explanation": "",
                "lo": kv["lo"],
                "k_level": kv["k_level"],
                "points": kv["points"],
                "explanation_images": [],
            }

    return answers


def extract_istqb_official(root: pathlib.Path) -> list[dict[str, Any]]:
    """Extract all 4 Official ISTQB CTFL v4.0 Sample Exams (A, B, C, D)."""
    all_items: list[dict[str, Any]] = []
    for exam_key in ["A", "B", "C", "D"]:
        qf = sorted(root.glob(f"ISTQB_CTFL_v4.0_Sample-Exam-{exam_key}-Questions*.pdf"))[0]
        af = sorted(root.glob(f"ISTQB_CTFL_v4.0_Sample-Exam-{exam_key}-Answers*.pdf"))[0]
        ver_m = re.search(r"_(v\d+\.\d+)\.pdf$", qf.name)
        ver = ver_m.group(1) if ver_m else "v4.0"

        q_map = parse_questions_pdf(qf, exam_key)
        a_map = parse_answers_pdf(af, exam_key)

        source_exam = f"istqb_sample_exam_{exam_key.lower()}"
        source_label = f"ISTQB CTFL v4.0 Sample Exam {exam_key} ({ver})"

        exam_records: list[dict[str, Any]] = []
        for qnum, qdata in q_map.items():
            adata = a_map.get(qnum, {})
            lo = adata.get("lo") or None
            chapter = None
            if lo:
                cm = re.match(r"FL-(\d+)\.", lo)
                if cm:
                    chapter = f"Chapter {cm.group(1)}"
            rec = make_question(
                qid=f"istqb-{exam_key.lower()}-{qnum.lower()}",
                source_exam=source_exam,
                source_label=source_label,
                source_files=[qf.name, af.name],
                question_number=qnum,
                is_appendix=qdata["is_appendix"],
                language="en",
                question=qdata["question"],
                tables=qdata["tables"],
                images=qdata["images"],
                options=qdata["options"],
                select_count=qdata["select_count"],
                correct_answers=adata.get("correct_answers", []),
                explanation=adata.get("explanation") or None,
                explanation_images=adata.get("explanation_images", []),
                learning_objective=lo,
                k_level=adata.get("k_level") or None,
                chapter=chapter,
                points=adata.get("points", qdata["points"]),
            )
            exam_records.append(rec)

        all_items.extend(exam_records)
        print(f"[Official {exam_key}] questions={len(exam_records)}, matched_answers={sum(1 for r in exam_records if r['correct_answers'])}")

    return all_items
