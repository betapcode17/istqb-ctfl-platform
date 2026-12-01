"""Shared utilities and schema builders for ISTQB PDF extraction."""

from __future__ import annotations

import hashlib
import pathlib
import re
from typing import Any

import pymupdf


ASSETS_DIR = pathlib.Path("istqb_data/assets")


def clean_text(text: str) -> str:
    """Normalize whitespace and clean soft hyphens/NBSP without losing line breaks."""
    if not text:
        return ""
    text = text.replace("\u00a0", " ").replace("\u200b", "").replace("\ufeff", "")
    # Normalize tabs to single spaces, strip trailing spaces per line
    lines = [re.sub(r"[ \t]+", " ", ln).strip() for ln in text.splitlines()]
    # Collapse 3+ consecutive blank lines into 2
    out: list[str] = []
    blank_count = 0
    for ln in lines:
        if not ln:
            blank_count += 1
            if blank_count <= 1:
                out.append("")
        else:
            blank_count = 0
            out.append(ln)
    return "\n".join(out).strip()


def join_wrapped_lines(text: str) -> str:
    """Join soft-wrapped lines inside paragraphs while preserving intentional breaks."""
    if not text:
        return ""
    lines = [ln.strip() for ln in text.splitlines()]
    result: list[str] = []
    for ln in lines:
        if not ln:
            if result and result[-1] != "":
                result.append("")
            continue
        if not result or result[-1] == "":
            result.append(ln)
            continue
        prev = result[-1]
        # Keep break before bullet points, roman numerals, or code/table lines
        if re.match(r"^([•\-\*]|\(?[ivx]+\)|[a-e]\)|[a-e]\.|\d+\.)", ln, re.I):
            result.append(ln)
        elif prev.endswith("-") and len(prev) > 2 and prev[-2].isalpha() and ln[0].islower():
            result[-1] = prev[:-1] + ln
        else:
            result[-1] = prev + " " + ln
    return "\n".join(result).strip()


def save_pixmap_image(doc: pymupdf.Document, xref: int, out_name: str) -> str:
    """Extract an image by xref to ASSETS_DIR and return relative path inside istqb_data/."""
    ASSETS_DIR.mkdir(parents=True, exist_ok=True)
    info = doc.extract_image(xref)
    ext = info.get("ext", "png")
    if ext not in ("png", "jpg", "jpeg", "webp"):
        pix = pymupdf.Pixmap(doc, xref)
        if pix.n - pix.alpha > 3:
            pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
        out_path = ASSETS_DIR / f"{out_name}.png"
        pix.save(str(out_path))
        return f"assets/{out_path.name}"
    out_path = ASSETS_DIR / f"{out_name}.{ext}"
    out_path.write_bytes(info["image"])
    return f"assets/{out_path.name}"


def image_sha256(rel_path: str) -> str:
    """Return short sha256 of an extracted asset file."""
    p = pathlib.Path("istqb_data") / rel_path
    if not p.exists():
        return ""
    return hashlib.sha256(p.read_bytes()).hexdigest()[:16]


def clean_table(raw_rows: list[list[Any]]) -> list[list[str]]:
    """Clean extracted PyMuPDF table cells into normalized string rows."""
    cleaned: list[list[str]] = []
    for row in raw_rows:
        c_row = [re.sub(r"\s+", " ", (cell or "")).strip() for cell in row]
        if any(c_row):
            cleaned.append(c_row)
    return cleaned


def make_question(
    *,
    qid: str,
    source_exam: str,
    source_label: str,
    source_files: list[str],
    question_number: str,
    question: str,
    options: list[dict[str, Any]],
    correct_answers: list[str],
    select_count: int = 1,
    is_appendix: bool = False,
    language: str = "en",
    tables: list[list[list[str]]] | None = None,
    images: list[str] | None = None,
    explanation: str | None = None,
    explanation_vi: str | None = None,
    explanation_images: list[str] | None = None,
    learning_objective: str | None = None,
    k_level: str | None = None,
    chapter: str | None = None,
    knowledge: str | None = None,
    points: int = 1,
) -> dict[str, Any]:
    """Create a normalized question record matching the web-app schema."""
    return {
        "id": qid,
        "source_exam": source_exam,
        "source_label": source_label,
        "source_files": source_files,
        "question_number": str(question_number),
        "is_appendix": is_appendix,
        "language": language,
        "question": question,
        "tables": tables or [],
        "images": images or [],
        "options": options,
        "select_count": select_count,
        "correct_answers": sorted(set(a.lower() for a in correct_answers if a)),
        "explanation": explanation,
        "explanation_vi": explanation_vi,
        "explanation_images": explanation_images or [],
        "learning_objective": learning_objective,
        "k_level": k_level,
        "chapter": chapter,
        "knowledge": knowledge,
        "points": points,
        "also_in_exams": [],
    }
