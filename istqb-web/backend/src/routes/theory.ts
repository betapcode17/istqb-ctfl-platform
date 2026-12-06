import { Router, Request, Response } from "express";
import { Theory } from "../models/Theory";
import { Question } from "../models/Question";
import { User } from "../models/User";
import { AuthRequest, requireAuth, resolveIdentity } from "../middleware/identity";

const router = Router();

router.get("/", async (_req: Request, res: Response) => {
  try {
    const chapters = await Theory.find().sort({ order: 1 }).lean();
    res.json({ chapters });
  } catch (err) {
    console.error("[THEORY] list error:", err);
    res.status(500).json({ error: "Không thể tải tài liệu lý thuyết." });
  }
});

router.get("/progress", resolveIdentity, async (req: AuthRequest, res: Response) => {
  try {
    const [allQuestions, chapters, user] = await Promise.all([
      Question.find({}, { id: 1, chapter: 1, learning_objective: 1 }).lean(),
      Theory.find().sort({ order: 1 }).select("chapter sections").lean(),
      req.userId ? User.findById(req.userId).select("completedTheory practiceState").lean() : Promise.resolve(null),
    ]);

    const revealedMap =
      ((user?.practiceState as { revealedMap?: Record<string, { isCorrect?: boolean }> } | null)
        ?.revealedMap) || {};

    const loStats: Record<string, { total: number; answered: number; correct: number }> = {};
    for (const q of allQuestions) {
      const lo = q.learning_objective;
      if (!lo) continue;
      if (!loStats[lo]) loStats[lo] = { total: 0, answered: 0, correct: 0 };
      loStats[lo].total += 1;
      const rev = revealedMap[q.id];
      if (rev) {
        loStats[lo].answered += 1;
        if (rev.isCorrect) loStats[lo].correct += 1;
      }
    }

    const savedSet = new Set<string>(user?.completedTheory || []);
    const autoSet = new Set<string>();

    for (const [lo, st] of Object.entries(loStats)) {
      if (st.total > 0 && st.answered >= st.total) {
        autoSet.add(lo);
      }
    }

    const sectionStats: Record<string, { total: number; answered: number; correct: number }> = {};
    for (const ch of chapters) {
      for (const sec of ch.sections || []) {
        let total = 0;
        let answered = 0;
        let correct = 0;
        const losWithQuestions: string[] = [];
        for (const lo of sec.learning_objectives || []) {
          const st = loStats[lo];
          if (st && st.total > 0) {
            total += st.total;
            answered += st.answered;
            correct += st.correct;
            losWithQuestions.push(lo);
          }
        }
        sectionStats[sec.section] = { total, answered, correct };

        const allQuestionsDone = total > 0 && answered >= total;
        const allChildLosDone =
          losWithQuestions.length > 0 &&
          losWithQuestions.every((lo) => savedSet.has(lo) || autoSet.has(lo));
        if (allQuestionsDone || allChildLosDone) {
          autoSet.add(sec.section);
        }
      }
    }

    const mergedCompleted = [...new Set([...savedSet, ...autoSet])];
    if (req.userId && mergedCompleted.length > savedSet.size) {
      await User.findByIdAndUpdate(req.userId, {
        $addToSet: { completedTheory: { $each: [...autoSet] } },
      }).catch(() => {});
    }

    res.json({
      completedTheory: mergedCompleted,
      loStats,
      sectionStats,
    });
  } catch (err) {
    console.error("[THEORY] get progress error:", err);
    res.status(500).json({ error: "Không thể tải tiến độ lý thuyết." });
  }
});

router.post("/progress", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { itemId, itemIds, completed = true } = req.body as {
      itemId?: string;
      itemIds?: string[];
      completed?: boolean;
    };
    const targets = Array.isArray(itemIds)
      ? itemIds.filter(Boolean)
      : itemId
      ? [itemId]
      : [];
    if (targets.length === 0) {
      res.status(400).json({ error: "Thiếu itemId." });
      return;
    }
    const update = completed
      ? { $addToSet: { completedTheory: { $each: targets } } }
      : { $pull: { completedTheory: { $in: targets } } };

    const user = await User.findByIdAndUpdate(req.userId, update, { new: true })
      .select("completedTheory")
      .lean();
    res.json({ completedTheory: user?.completedTheory || [] });
  } catch (err) {
    console.error("[THEORY] progress error:", err);
    res.status(500).json({ error: "Không thể lưu tiến độ lý thuyết." });
  }
});

router.get("/by-lo/:lo", async (req: Request, res: Response) => {
  try {
    const lo = String(req.params.lo);
    const chapters = await Theory.find().sort({ order: 1 }).lean();

    // Build ordered LO sequence across the entire syllabus
    const orderedLos: { code: string; k_level: string; vi: string; en: string; chapter: string }[] = [];
    for (const ch of chapters) {
      for (const item of ch.learning_objectives_list || []) {
        orderedLos.push({ ...item, chapter: ch.chapter });
      }
    }

    const theory = chapters.find((ch) =>
      ch.sections.some((s) => s.learning_objectives.includes(lo))
    );
    if (!theory) {
      res.status(404).json({ error: "Không tìm thấy mục lý thuyết phù hợp." });
      return;
    }
    const section = theory.sections.find((s) => s.learning_objectives.includes(lo));
    const curLoIdx = orderedLos.findIndex((x) => x.code === lo);
    const prevLo = curLoIdx > 0 ? orderedLos[curLoIdx - 1] : null;
    const nextLo = curLoIdx >= 0 && curLoIdx < orderedLos.length - 1 ? orderedLos[curLoIdx + 1] : null;
    const currentLoInfo = curLoIdx >= 0 ? orderedLos[curLoIdx] : null;

    res.json({
      chapter: theory.chapter,
      title_vi: theory.title_vi,
      title_en: theory.title_en,
      section,
      currentLo: currentLoInfo,
      prevLo,
      nextLo,
    });
  } catch (err) {
    console.error("[THEORY] by-lo error:", err);
    res.status(500).json({ error: "Lỗi khi tra cứu lý thuyết." });
  }
});

export default router;
