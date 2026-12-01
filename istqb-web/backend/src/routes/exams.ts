import { Router, Response } from "express";
import { Question, IQuestion } from "../models/Question";
import { ExamSession } from "../models/ExamSession";
import { ExamSet } from "../models/ExamSet";
import { Mistake } from "../models/Mistake";
import { AuthRequest, requireAuth } from "../middleware/identity";

const router = Router();
router.use(requireAuth);

const OFFICIAL_DISTRIBUTION: Record<string, number> = {
  "Chapter 1": 8,
  "Chapter 2": 6,
  "Chapter 3": 4,
  "Chapter 4": 11,
  "Chapter 5": 9,
  "Chapter 6": 2,
};

function answersEqual(selected: string[], correct: string[]): boolean {
  const s = [...new Set(selected.map((x) => x.toLowerCase()))].sort();
  const c = [...new Set(correct.map((x) => x.toLowerCase()))].sort();
  return s.length === c.length && s.every((v, i) => v === c[i]);
}

router.post("/start", async (req: AuthRequest, res: Response) => {
  try {
    const ownerId = req.ownerId!;
    const {
      examSource = "random_40",
      durationMinutes,
      chapter,
      questionCount = 40,
    } = req.body as {
      examSource?: string;
      durationMinutes?: number;
      chapter?: string;
      questionCount?: number;
    };

    let selectedQuestions: IQuestion[] = [];
    let title = "Đề thi thử ISTQB CTFL v4.0 (40 câu chuẩn tỷ trọng)";
    let resolvedDuration = Number(durationMinutes) || 60;

    if (examSource === "random_40") {
      for (const [ch, count] of Object.entries(OFFICIAL_DISTRIBUTION)) {
        const sampled = await Question.aggregate([
          { $match: { chapter: ch } },
          { $sample: { size: count } },
        ]);
        selectedQuestions.push(...sampled);
      }
    } else if (examSource === "chapter_custom" && chapter) {
      const cnt = Math.min(Math.max(questionCount || 20, 5), 60);
      selectedQuestions = await Question.aggregate([
        { $match: { chapter } },
        { $sample: { size: cnt } },
      ]);
      title = `Đề thi thử ${chapter} (${selectedQuestions.length} câu)`;
    } else {
      const examMeta = await ExamSet.findOne({ source_exam: examSource }).lean();
      if (examMeta && !durationMinutes) {
        resolvedDuration = examMeta.durationMinutes || 60;
      }
      selectedQuestions = (await Question.find({
        $or: [{ source_exam: examSource }, { "also_in_exams.source_exam": examSource }],
      })
        .sort({ is_appendix: 1, question_number: 1 })
        .lean()) as unknown as IQuestion[];
      if (examMeta?.source_label) {
        title = examMeta.source_label;
      } else if (selectedQuestions.length > 0) {
        title = selectedQuestions[0].source_label || `Đề thi ${examSource}`;
      }
    }

    if (selectedQuestions.length === 0) {
      res.status(404).json({ error: "Không tìm thấy câu hỏi để tạo đề thi." });
      return;
    }

    const questionIds = selectedQuestions.map((q) => q.id);
    const session = await ExamSession.create({
      ownerId,
      mode: examSource === "random_40" ? "mock" : "custom",
      examSource,
      title,
      durationMinutes: resolvedDuration,
      startedAt: new Date(),
      status: "in_progress",
      questionIds,
      answers: [],
      flagged: [],
      total: questionIds.length,
    });

    const sanitized = selectedQuestions.map((q) => ({
      id: q.id,
      source_exam: q.source_exam,
      source_label: q.source_label,
      question_number: q.question_number,
      question: q.question,
      tables: q.tables,
      images: q.images,
      options: q.options,
      select_count: q.select_count,
      chapter: q.chapter,
      k_level: q.k_level,
      learning_objective: q.learning_objective,
    }));

    res.status(201).json({
      session: {
        _id: session._id,
        title: session.title,
        examSource: session.examSource,
        durationMinutes: session.durationMinutes,
        startedAt: session.startedAt,
        status: session.status,
        total: session.total,
        answers: session.answers,
        flagged: session.flagged,
      },
      questions: sanitized,
    });
  } catch (err) {
    console.error("[EXAMS] start error:", err);
    res.status(500).json({ error: "Không thể khởi tạo bài thi." });
  }
});

router.get("/history", async (req: AuthRequest, res: Response) => {
  try {
    const ownerId = req.ownerId!;
    const sessions = await ExamSession.find({ ownerId })
      .sort({ startedAt: -1 })
      .limit(50)
      .select("-answers -questionIds")
      .lean();
    res.json({ sessions });
  } catch (err) {
    console.error("[EXAMS] history error:", err);
    res.status(500).json({ error: "Không thể tải lịch sử thi." });
  }
});

router.get("/:id", async (req: AuthRequest, res: Response) => {
  try {
    const session = await ExamSession.findOne({ _id: req.params.id, ownerId: req.ownerId! }).lean();
    if (!session) {
      res.status(404).json({ error: "Không tìm thấy phiên thi." });
      return;
    }

    const qDocs = await Question.find({ id: { $in: session.questionIds } }).lean();
    const qMap = new Map(qDocs.map((q) => [q.id, q]));
    const orderedQuestions = session.questionIds
      .map((id) => qMap.get(id))
      .filter((q): q is NonNullable<typeof q> => Boolean(q))
      .map((q) => {
        if (session.status === "submitted") return q;
        return {
          id: q.id,
          source_exam: q.source_exam,
          source_label: q.source_label,
          question_number: q.question_number,
          question: q.question,
          tables: q.tables,
          images: q.images,
          options: q.options,
          select_count: q.select_count,
          chapter: q.chapter,
          k_level: q.k_level,
          learning_objective: q.learning_objective,
        };
      });

    res.json({ session, questions: orderedQuestions });
  } catch (err) {
    console.error("[EXAMS] get error:", err);
    res.status(500).json({ error: "Lỗi khi tải phiên thi." });
  }
});

router.patch("/:id/progress", async (req: AuthRequest, res: Response) => {
  try {
    const { answers, flagged } = req.body as {
      answers?: { questionId: string; selected: string[] }[];
      flagged?: string[];
    };
    const session = await ExamSession.findOne({ _id: req.params.id, ownerId: req.ownerId! });
    if (!session) {
      res.status(404).json({ error: "Không tìm thấy phiên thi." });
      return;
    }
    if (session.status === "submitted") {
      res.status(400).json({ error: "Bài thi đã nộp." });
      return;
    }
    if (Array.isArray(answers)) session.answers = answers;
    if (Array.isArray(flagged)) session.flagged = flagged;
    await session.save();
    res.json({ ok: true });
  } catch (err) {
    console.error("[EXAMS] progress error:", err);
    res.status(500).json({ error: "Không thể lưu tiến độ bài thi." });
  }
});

router.post("/:id/submit", async (req: AuthRequest, res: Response) => {
  try {
    const ownerId = req.ownerId!;
    const { answers, flagged } = req.body as {
      answers?: { questionId: string; selected: string[] }[];
      flagged?: string[];
    };

    const session = await ExamSession.findOne({ _id: req.params.id, ownerId });
    if (!session) {
      res.status(404).json({ error: "Không tìm thấy phiên thi." });
      return;
    }

    if (session.status === "submitted") {
      const qDocs = await Question.find({ id: { $in: session.questionIds } }).lean();
      res.json({ session, questions: qDocs });
      return;
    }

    const qDocs = await Question.find({ id: { $in: session.questionIds } }).lean();
    const qMap = new Map(qDocs.map((q) => [q.id, q]));
    const ansMap = new Map((answers || session.answers).map((a) => [a.questionId, a.selected || []]));

    let score = 0;
    const chTotals: Record<string, { correct: number; total: number }> = {};
    const gradedAnswers: { questionId: string; selected: string[]; isCorrect: boolean }[] = [];
    const mistakeOps: Promise<unknown>[] = [];

    for (const qid of session.questionIds) {
      const q = qMap.get(qid);
      if (!q) continue;
      const selected = ansMap.get(qid) || [];
      const isCorrect = answersEqual(selected, q.correct_answers);
      if (isCorrect) score += 1;

      const ch = q.chapter || "Other";
      if (!chTotals[ch]) chTotals[ch] = { correct: 0, total: 0 };
      chTotals[ch].total += 1;
      if (isCorrect) chTotals[ch].correct += 1;

      gradedAnswers.push({ questionId: qid, selected, isCorrect });

      if (!isCorrect) {
        mistakeOps.push(
          Mistake.findOneAndUpdate(
            { ownerId, questionId: qid },
            {
              $inc: { wrongCount: 1 },
              $set: {
                chapter: q.chapter,
                learningObjective: q.learning_objective,
                correctStreak: 0,
                status: "learning",
                lastWrongAt: new Date(),
                lastReviewedAt: new Date(),
              },
            },
            { upsert: true, new: true }
          )
        );
      }
    }

    await Promise.all(mistakeOps);

    const total = session.questionIds.length;
    const percentage = total > 0 ? Math.round((score / total) * 1000) / 10 : 0;
    const passed = percentage >= 65;

    session.answers = gradedAnswers;
    if (Array.isArray(flagged)) session.flagged = flagged;
    session.score = score;
    session.total = total;
    session.percentage = percentage;
    session.passed = passed;
    session.status = "submitted";
    session.submittedAt = new Date();
    session.chapterBreakdown = Object.entries(chTotals)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([chapter, st]) => ({
        chapter,
        correct: st.correct,
        total: st.total,
        percentage: st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0,
      }));

    await session.save();

    const orderedQuestions = session.questionIds
      .map((id) => qMap.get(id))
      .filter((q): q is NonNullable<typeof q> => Boolean(q));

    res.json({ session, questions: orderedQuestions });
  } catch (err) {
    console.error("[EXAMS] submit error:", err);
    res.status(500).json({ error: "Không thể chấm điểm bài thi." });
  }
});

export default router;
