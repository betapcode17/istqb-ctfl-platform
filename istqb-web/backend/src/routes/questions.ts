import { Router, Request, Response } from "express";
import { Question } from "../models/Question";
import { ExamSet } from "../models/ExamSet";
import { Theory } from "../models/Theory";
import { requireAuth } from "../middleware/identity";

const router = Router();

export async function ensureExamSetsSynced(): Promise<void> {
  const existingCount = await ExamSet.countDocuments();
  if (existingCount > 0) return;

  const grouped = await Question.aggregate([
    {
      $group: {
        _id: "$source_exam",
        label: { $first: "$source_label" },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  if (grouped.length === 0) return;
  const ops = grouped.map((g, i) => ({
    updateOne: {
      filter: { source_exam: g._id },
      update: {
        $setOnInsert: {
          source_exam: g._id,
          source_label: g.label || g._id,
          description: "",
          durationMinutes: 60,
          isPublished: true,
          order: i + 1,
        },
      },
      upsert: true,
    },
  }));
  await ExamSet.bulkWrite(ops);
}

router.get("/meta", async (_req: Request, res: Response) => {
  try {
    await ensureExamSetsSynced();
    const [chapters, examSets, rawCounts, alsoCounts, kLevels, loCounts, theoryChapters, total] = await Promise.all([
      Question.aggregate([
        { $group: { _id: "$chapter", count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]),
      ExamSet.find({ isPublished: true }).sort({ order: 1, source_exam: 1 }).lean(),
      Question.aggregate([{ $group: { _id: "$source_exam", count: { $sum: 1 } } }]),
      Question.aggregate([
        { $unwind: "$also_in_exams" },
        { $group: { _id: "$also_in_exams.source_exam", count: { $sum: 1 } } },
      ]),
      Question.aggregate([
        { $match: { k_level: { $ne: null } } },
        { $group: { _id: "$k_level", count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]),
      Question.aggregate([
        { $match: { learning_objective: { $ne: null } } },
        { $group: { _id: "$learning_objective", chapter: { $first: "$chapter" }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]),
      Theory.find().sort({ order: 1 }).select("chapter learning_objectives_list").lean(),
      Question.countDocuments(),
    ]);

    const countMap = new Map<string, number>();
    for (const r of rawCounts) countMap.set(r._id, (countMap.get(r._id) || 0) + r.count);
    for (const a of alsoCounts) countMap.set(a._id, (countMap.get(a._id) || 0) + a.count);

    const loCountMap = new Map<string, { chapter: string; count: number }>();
    for (const l of loCounts) {
      if (l._id) loCountMap.set(l._id, { chapter: l.chapter || "", count: l.count });
    }

    const seenLo = new Set<string>();
    const los: { lo: string; chapter: string; title_vi: string; k_level: string; count: number }[] = [];
    for (const th of theoryChapters) {
      for (const item of th.learning_objectives_list || []) {
        seenLo.add(item.code);
        los.push({
          lo: item.code,
          chapter: th.chapter,
          title_vi: item.vi || "",
          k_level: item.k_level || "",
          count: loCountMap.get(item.code)?.count || 0,
        });
      }
    }
    for (const l of loCounts) {
      if (l._id && !seenLo.has(l._id)) {
        los.push({
          lo: l._id,
          chapter: l.chapter || "",
          title_vi: "",
          k_level: "",
          count: l.count,
        });
      }
    }

    res.json({
      total,
      chapters: chapters.map((c) => ({ chapter: c._id || "Other", count: c.count })),
      exams: examSets.map((e) => ({
        source_exam: e.source_exam,
        label: e.source_label,
        description: e.description,
        durationMinutes: e.durationMinutes,
        count: countMap.get(e.source_exam) || 0,
      })),
      kLevels: kLevels.map((k) => ({ k_level: k._id, count: k.count })),
      los,
    });
  } catch (err) {
    console.error("[QUESTIONS] meta error:", err);
    res.status(500).json({ error: "Không thể tải danh mục câu hỏi." });
  }
});

// Quiz bank requires authentication; strips answers/explanations until explicitly checked via /api/practice/answer
router.get("/", requireAuth, async (req: Request, res: Response) => {
  try {
    const {
      chapter,
      lo,
      los,
      source_exam,
      k_level,
      search,
      has_media,
      shuffle,
      limit = "50",
      page = "1",
    } = req.query as Record<string, string | undefined>;

    const andConditions: Record<string, unknown>[] = [];
    if (chapter) andConditions.push({ chapter });
    if (los) {
      const loArr = los
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (loArr.length > 0) {
        andConditions.push({ learning_objective: { $in: loArr } });
      }
    } else if (lo) {
      andConditions.push({ learning_objective: lo });
    }
    if (source_exam) {
      andConditions.push({
        $or: [{ source_exam }, { "also_in_exams.source_exam": source_exam }],
      });
    }
    if (k_level) andConditions.push({ k_level });
    if (has_media === "true") {
      andConditions.push({
        $or: [{ "images.0": { $exists: true } }, { "tables.0": { $exists: true } }],
      });
    }
    if (search && search.trim()) {
      const rx = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      andConditions.push({
        $or: [{ question: rx }, { learning_objective: rx }, { knowledge: rx }, { id: rx }],
      });
    }

    const filter: Record<string, unknown> = andConditions.length > 0 ? { $and: andConditions } : {};
    const lim = Math.min(Math.max(parseInt(limit, 10) || 50, 1), 650);
    const pg = Math.max(parseInt(page, 10) || 1, 1);

    const total = await Question.countDocuments(filter);
    const hiddenProjection = {
      correct_answers: 0,
      explanation: 0,
      explanation_vi: 0,
      explanation_images: 0,
    };

    let items;
    if (shuffle === "true") {
      items = await Question.aggregate([
        { $match: filter },
        { $sample: { size: Math.min(lim, total || 1) } },
        { $project: hiddenProjection },
      ]);
    } else {
      const parseChapterNum = (ch?: string | null): number => {
        const m = String(ch || "").match(/\d+/);
        return m ? parseInt(m[0], 10) : 999;
      };
      const parseLoParts = (lo?: string | null): [number, number, number] => {
        const m = String(lo || "").match(/(\d+)\.(\d+)\.(\d+)/);
        return m ? [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)] : [999, 999, 999];
      };

      const allMatching = await Question.find(filter, hiddenProjection).lean();
      allMatching.sort((a, b) => {
        if (!source_exam) {
          const chDiff = parseChapterNum(a.chapter) - parseChapterNum(b.chapter);
          if (chDiff !== 0) return chDiff;

          const loA = parseLoParts(a.learning_objective);
          const loB = parseLoParts(b.learning_objective);
          for (let i = 0; i < 3; i++) {
            if (loA[i] !== loB[i]) return loA[i] - loB[i];
          }
        }

        const examDiff = String(a.source_exam || "").localeCompare(String(b.source_exam || ""));
        if (examDiff !== 0) return examDiff;

        return String(a.question_number || "").localeCompare(
          String(b.question_number || ""),
          undefined,
          { numeric: true, sensitivity: "base" }
        );
      });

      items = allMatching.slice((pg - 1) * lim, pg * lim);
    }

    res.json({ total, page: pg, limit: lim, questions: items });
  } catch (err) {
    console.error("[QUESTIONS] list error:", err);
    res.status(500).json({ error: "Không thể tải danh sách câu hỏi." });
  }
});

router.get("/:id", requireAuth, async (req: Request, res: Response) => {
  try {
    const q = await Question.findOne(
      { id: req.params.id },
      { correct_answers: 0, explanation: 0, explanation_vi: 0, explanation_images: 0 }
    ).lean();
    if (!q) {
      res.status(404).json({ error: "Không tìm thấy câu hỏi." });
      return;
    }
    res.json(q);
  } catch (err) {
    console.error("[QUESTIONS] get error:", err);
    res.status(500).json({ error: "Lỗi khi tải câu hỏi." });
  }
});

export default router;
