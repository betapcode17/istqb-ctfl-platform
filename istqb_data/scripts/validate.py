"""Validate all generated JSON files and image asset references in istqb_data/."""

from __future__ import annotations

import json
import pathlib


def main() -> None:
    base = pathlib.Path("istqb_data")
    assert base.exists(), "istqb_data/ missing"

    exam_files = sorted((base / "exams").glob("*.json"))
    assert len(exam_files) == 16, f"Expected 16 exam files, got {len(exam_files)}"

    raw = json.loads((base / "all_questions_raw.json").read_text(encoding="utf-8"))
    dedup = json.loads((base / "questions_deduped.json").read_text(encoding="utf-8"))
    report = json.loads((base / "duplicates_report.json").read_text(encoding="utf-8"))

    assert raw["total_questions"] == 610
    assert dedup["total_raw_questions"] == 610
    assert dedup["total_unique_questions"] == len(dedup["questions"])
    assert dedup["duplicates_removed"] == len(report["duplicates"])

    seen_ids: set[str] = set()
    missing_assets: list[str] = []
    bad_records: list[tuple[str, str]] = []

    raw_ids = [q["id"] for q in raw["questions"]]
    assert len(raw_ids) == len(set(raw_ids)), "Duplicate IDs in all_questions_raw.json!"

    for q in dedup["questions"]:
        qid = q["id"]
        if qid in seen_ids:
            bad_records.append((qid, "DUPLICATE_ID"))
        seen_ids.add(qid)

        if not q.get("question", "").strip():
            bad_records.append((qid, "EMPTY_QUESTION"))

        opts = q.get("options", [])
        if len(opts) < 4:
            bad_records.append((qid, f"FEW_OPTIONS_{len(opts)}"))

        opt_keys = {o["key"] for o in opts}
        if not q.get("correct_answers"):
            bad_records.append((qid, "EMPTY_CORRECT_ANSWERS"))
        elif not set(q["correct_answers"]).issubset(opt_keys):
            bad_records.append((qid, f"INVALID_ANSWER_KEY_{q['correct_answers']}"))

        for o in opts:
            if not o.get("text", "").strip() and not o.get("image"):
                bad_records.append((qid, f"EMPTY_OPTION_{o['key']}"))
            if o.get("image") and not (base / o["image"]).exists():
                missing_assets.append(o["image"])

        for img_rel in q.get("images", []) + q.get("explanation_images", []):
            if not (base / img_rel).exists():
                missing_assets.append(img_rel)

    assert not missing_assets, f"Missing asset files: {missing_assets}"
    assert not bad_records, f"Invalid question records: {bad_records}"

    asset_count = len(list((base / "assets").glob("*")))
    print(f"VALIDATION PASSED!")
    print(f"  Exam JSON files: {len(exam_files)}")
    print(f"  Raw questions:   {raw['total_questions']}")
    print(f"  Unique questions:{dedup['total_unique_questions']}")
    print(f"  Duplicates removed: {dedup['duplicates_removed']}")
    print(f"  Asset images on disk: {asset_count}")


if __name__ == "__main__":
    main()
