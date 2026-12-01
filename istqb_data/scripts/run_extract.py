"""Master extraction runner: extracts all PDFs into per-exam JSONs and all_questions_raw.json."""

from __future__ import annotations

import json
import pathlib
import sys

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPT_DIR))

from parse_10de import extract_10de  # noqa: E402
from parse_ctfl_astqb import extract_ctfl_astqb  # noqa: E402
from parse_istqb_official import extract_istqb_official  # noqa: E402


def main() -> None:
    root = pathlib.Path(".").resolve()
    out_dir = root / "istqb_data"
    exams_dir = out_dir / "exams"
    exams_dir.mkdir(parents=True, exist_ok=True)

    all_questions = []
    all_questions.extend(extract_istqb_official(root))
    all_questions.extend(extract_ctfl_astqb(root))
    all_questions.extend(extract_10de(root))

    # Group by source_exam and write individual exam JSON files
    by_exam: dict[str, list[dict]] = {}
    for q in all_questions:
        by_exam.setdefault(q["source_exam"], []).append(q)

    for exam_key, qs in by_exam.items():
        exam_payload = {
            "source_exam": exam_key,
            "source_label": qs[0]["source_label"],
            "source_files": qs[0]["source_files"],
            "total_questions": len(qs),
            "questions": qs,
        }
        (exams_dir / f"{exam_key}.json").write_text(
            json.dumps(exam_payload, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )

    raw_payload = {
        "total_exams": len(by_exam),
        "total_questions": len(all_questions),
        "questions": all_questions,
    }
    (out_dir / "all_questions_raw.json").write_text(
        json.dumps(raw_payload, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    # Integrity audit
    print("\n=== EXTRACTION AUDIT ===")
    print(f"Total exams: {len(by_exam)}, Total raw questions: {len(all_questions)}")
    issues = []
    for q in all_questions:
        if not q["question"].strip():
            issues.append((q["id"], "EMPTY_QUESTION"))
        if len(q["options"]) < 4:
            issues.append((q["id"], f"OPTIONS_COUNT={len(q['options'])}"))
        if not q["correct_answers"]:
            issues.append((q["id"], "NO_CORRECT_ANSWER"))
        for o in q["options"]:
            if not o["text"].strip() and not o.get("image"):
                issues.append((q["id"], f"EMPTY_OPTION_{o['key']}"))
    print(f"Issues found: {len(issues)}")
    for it in issues[:40]:
        print(" ", it)


if __name__ == "__main__":
    main()
