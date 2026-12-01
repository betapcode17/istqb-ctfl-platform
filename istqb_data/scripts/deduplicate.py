"""Deduplicate extracted ISTQB questions and generate questions_deduped.json + duplicates_report.json."""

from __future__ import annotations

import difflib
import json
import pathlib
import re
import unicodedata
from typing import Any

from common import image_sha256


def normalize_text(s: str) -> str:
    """Normalize text for comparison: lowercase, ASCII quotes/dashes, collapse whitespace/punct."""
    if not s:
        return ""
    s = unicodedata.normalize("NFKC", s).lower()
    s = s.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')
    s = s.replace("–", "-").replace("—", "-")
    # Remove trailing 'Select ONE/TWO options.' if any leaked
    s = re.sub(r"\bselect\s+(?:one|two|three)\s+options?\.?", "", s)
    s = re.sub(r"[^a-z0-9\s]", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def options_signature(q: dict[str, Any]) -> str:
    """Normalized sorted-or-ordered signature of option texts."""
    parts = [normalize_text(o.get("text", "")) for o in q.get("options", [])]
    return " | ".join(parts)


def full_signature(q: dict[str, Any]) -> str:
    """Combined normalized stem + options signature."""
    return f"{normalize_text(q.get('question', ''))} || {options_signature(q)}"


def source_priority(q: dict[str, Any]) -> tuple[int, int, int, int]:
    """Rank canonical candidate: Official ISTQB > ASTQB > 10De, then richer metadata."""
    se = q.get("source_exam", "")
    tier = 3 if se.startswith("istqb_sample_exam") else (2 if se.startswith("ctfl_") else 1)
    has_en_expl = 1 if q.get("explanation") else 0
    has_vi_expl = 1 if q.get("explanation_vi") else 0
    has_lo = 1 if q.get("learning_objective") else 0
    return (tier, has_lo, has_en_expl + has_vi_expl, len(q.get("tables", [])) + len(q.get("images", [])))


def merge_metadata(canonical: dict[str, Any], dup: dict[str, Any]) -> None:
    """Merge complementary fields (explanations, LO, K-level, knowledge, images) from duplicate into canonical."""
    if not canonical.get("explanation") and dup.get("explanation"):
        canonical["explanation"] = dup["explanation"]
    if not canonical.get("explanation_vi") and dup.get("explanation_vi"):
        canonical["explanation_vi"] = dup["explanation_vi"]
    if not canonical.get("learning_objective") and dup.get("learning_objective"):
        canonical["learning_objective"] = dup["learning_objective"]
    if not canonical.get("k_level") and dup.get("k_level"):
        canonical["k_level"] = dup["k_level"]
    if not canonical.get("chapter") and dup.get("chapter"):
        canonical["chapter"] = dup["chapter"]
    if not canonical.get("knowledge") and dup.get("knowledge"):
        canonical["knowledge"] = dup["knowledge"]
    if not canonical.get("images") and dup.get("images"):
        canonical["images"] = dup["images"]
    if not canonical.get("tables") and dup.get("tables"):
        canonical["tables"] = dup["tables"]
    if not canonical.get("explanation_images") and dup.get("explanation_images"):
        canonical["explanation_images"] = dup["explanation_images"]

    canonical.setdefault("also_in_exams", []).append({
        "id": dup["id"],
        "source_exam": dup["source_exam"],
        "source_label": dup["source_label"],
        "question_number": dup["question_number"],
    })


def are_near_duplicate(q1: dict[str, Any], q2: dict[str, Any]) -> tuple[bool, float, str]:
    """Determine if two questions are duplicates/near-duplicates with high precision."""
    s1 = normalize_text(q1.get("question", ""))
    s2 = normalize_text(q2.get("question", ""))
    o1 = [normalize_text(o.get("text", "")) for o in q1.get("options", [])]
    o2 = [normalize_text(o.get("text", "")) for o in q2.get("options", [])]

    full1 = f"{s1} || {' | '.join(o1)}"
    full2 = f"{s2} || {' | '.join(o2)}"
    if full1 == full2 and full1.strip():
        return True, 1.0, "exact_normalized"

    # Guard: if both have images, check if image hashes differ when stem is short/generic
    imgs1 = [image_sha256(p) for p in q1.get("images", [])]
    imgs2 = [image_sha256(p) for p in q2.get("images", [])]

    # Compare stem similarity
    stem_sim = difflib.SequenceMatcher(None, s1, s2).ratio() if (s1 and s2) else 0.0
    if stem_sim < 0.80:
        return False, stem_sim, "stem_different"

    # Compare options similarity (order-independent set overlap + ordered ratio)
    opt_str1 = " | ".join(o1)
    opt_str2 = " | ".join(o2)
    opt_sim = difflib.SequenceMatcher(None, opt_str1, opt_str2).ratio() if (opt_str1 and opt_str2) else 0.0
    set_o1 = {x for x in o1 if x}
    set_o2 = {x for x in o2 if x}
    opt_jaccard = (len(set_o1 & set_o2) / len(set_o1 | set_o2)) if (set_o1 or set_o2) else 0.0

    # Require BOTH stem AND options to match strongly so different questions with similar templates aren't merged
    combined_sim = 0.5 * stem_sim + 0.5 * max(opt_sim, opt_jaccard)
    if stem_sim >= 0.88 and max(opt_sim, opt_jaccard) >= 0.85:
        # Extra guard if both have tables of different sizes
        t1, t2 = q1.get("tables", []), q2.get("tables", [])
        if t1 and t2 and len(t1[0]) != len(t2[0]):
            return False, combined_sim, "table_mismatch"
        # Extra guard if both have images with completely different hashes AND stem references figure/diagram
        if imgs1 and imgs2 and set(imgs1).isdisjoint(set(imgs2)) and stem_sim < 0.96:
            return False, combined_sim, "image_mismatch"
        return True, round(combined_sim, 4), "fuzzy_high_match"

    return False, round(combined_sim, 4), "below_threshold"


def main() -> None:
    out_dir = pathlib.Path("istqb_data")
    raw_data = json.loads((out_dir / "all_questions_raw.json").read_text(encoding="utf-8"))
    questions: list[dict[str, Any]] = raw_data["questions"]

    # Sort candidates so highest-priority canonical records come first
    indexed = sorted(questions, key=source_priority, reverse=True)

    kept: list[dict[str, Any]] = []
    exact_map: dict[str, int] = {}
    clusters: list[dict[str, Any]] = []
    answer_conflicts: list[dict[str, Any]] = []

    # Token index for fast candidate lookup before SequenceMatcher
    for q in indexed:
        sig = full_signature(q)
        matched_idx: int | None = None
        match_score = 0.0
        match_type = ""

        if sig in exact_map:
            matched_idx = exact_map[sig]
            match_score = 1.0
            match_type = "exact_normalized"
        else:
            q_tokens = set(normalize_text(q["question"]).split())
            for k_idx, k_q in enumerate(kept):
                k_tokens = set(normalize_text(k_q["question"]).split())
                if q_tokens and k_tokens:
                    tok_overlap = len(q_tokens & k_tokens) / max(len(q_tokens), len(k_tokens))
                    if tok_overlap < 0.65:
                        continue
                ok, score, mtype = are_near_duplicate(k_q, q)
                if ok:
                    matched_idx = k_idx
                    match_score = score
                    match_type = mtype
                    break

        if matched_idx is not None:
            canon = kept[matched_idx]
            merge_metadata(canon, q)
            # Audit answer consistency
            c_ans = sorted(canon.get("correct_answers", []))
            d_ans = sorted(q.get("correct_answers", []))
            # Note: if options were in same order, answers should match
            c_opts = [normalize_text(o.get("text", "")) for o in canon.get("options", [])]
            d_opts = [normalize_text(o.get("text", "")) for o in q.get("options", [])]
            same_opt_order = (c_opts == d_opts)
            if c_ans != d_ans and same_opt_order:
                answer_conflicts.append({
                    "kept_id": canon["id"],
                    "dup_id": q["id"],
                    "kept_answer": c_ans,
                    "dup_answer": d_ans,
                })
            clusters.append({
                "kept_id": canon["id"],
                "kept_source": canon["source_exam"],
                "removed_id": q["id"],
                "removed_source": q["source_exam"],
                "match_type": match_type,
                "similarity": match_score,
                "same_option_order": same_opt_order,
                "question_preview": canon["question"][:140],
            })
        else:
            new_q = json.loads(json.dumps(q))
            new_q["also_in_exams"] = []
            kept.append(new_q)
            exact_map[sig] = len(kept) - 1

    dedup_payload = {
        "total_raw_questions": len(questions),
        "total_unique_questions": len(kept),
        "duplicates_removed": len(questions) - len(kept),
        "questions": kept,
    }
    (out_dir / "questions_deduped.json").write_text(
        json.dumps(dedup_payload, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    report_payload = {
        "summary": {
            "total_raw_questions": len(questions),
            "total_unique_questions": len(kept),
            "duplicates_removed": len(questions) - len(kept),
            "answer_conflicts_count": len(answer_conflicts),
        },
        "answer_conflicts": answer_conflicts,
        "duplicates": clusters,
    }
    (out_dir / "duplicates_report.json").write_text(
        json.dumps(report_payload, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    print("=== DEDUPLICATION SUMMARY ===")
    print(f"Raw: {len(questions)} -> Unique: {len(kept)} (Removed {len(questions) - len(kept)} duplicates)")
    print(f"Answer conflicts (with identical option order): {len(answer_conflicts)}")


if __name__ == "__main__":
    main()
