"""Build combined bilingual theory_vi.json from Chapters 1-6 and verify 100% LO coverage."""

from __future__ import annotations

import json
import pathlib
import sys

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPT_DIR))

from theory_ch1_3 import CHAPTERS_1_TO_3  # noqa: E402
from theory_ch4_6 import CHAPTERS_4_TO_6  # noqa: E402


def main() -> None:
    base = pathlib.Path("istqb_data")
    chapters = CHAPTERS_1_TO_3 + CHAPTERS_4_TO_6

    payload = {
        "title": "Lý thuyết ISTQB CTFL v4.0.1 — Song ngữ Anh / Việt đầy đủ",
        "syllabus_version": "4.0.1 (2024-09-15)",
        "chapters": chapters,
    }

    out_path = base / "theory_vi.json"
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")

    # Verify 100% LO coverage against questions_deduped.json
    covered = {
        lo
        for ch in chapters
        for sec in ch["sections"]
        for lo in sec["learning_objectives"]
    }
    qs = json.loads((base / "questions_deduped.json").read_text(encoding="utf-8"))["questions"]
    needed = {q["learning_objective"] for q in qs if q.get("learning_objective")}
    missing = sorted(needed - covered)

    total_keywords = sum(len(ch.get("keywords", [])) for ch in chapters)
    total_blocks = sum(len(sec.get("blocks", [])) for ch in chapters for sec in ch["sections"])

    print(f"Saved {out_path}")
    print(f"Chapters: {len(chapters)} | Keywords: {total_keywords} | Bilingual blocks: {total_blocks}")
    print(f"Covered LOs: {len(covered)} | Missing LOs from question bank: {missing}")
    assert not missing, f"Missing LOs: {missing}"


if __name__ == "__main__":
    main()
