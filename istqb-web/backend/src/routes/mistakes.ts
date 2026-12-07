import { Router, Response } from "express";
import { Question } from "../models/Question";
import { Mistake } from "../models/Mistake";
import { ExamSession } from "../models/ExamSession";
import { User } from "../models/User";
import { AuthRequest, requireAuth, resolveIdentity } from "../middleware/identity";

const router = Router();

// Get / save user's current practice session state (current question index, filters, answers)
router.get("/practice/state", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId).select("practiceState").lean();
    res.json({ state: user?.practiceState || null });
  } catch (err) {
    console.error("[PRACTICE] get state error:", err);
    res.status(500).json({ error: "Không thể tải trạng thái luyện tập." });
  }
});

router.put("/practice/state", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    await User.findByIdAndUpdate(req.userId, { $set: { practiceState: req.body } });
    res.json({ ok: true });
  } catch (err) {
    console.error("[PRACTICE] save state error:", err);
    res.status(500).json({ error: "Không thể lưu trạng thái luyện tập." });
  }
});

// Record a single practice answer -> auto-track mistake bank & streak
router.post("/practice/answer", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const ownerId = req.ownerId!;
    const { questionId, selected } = req.body as { questionId?: string; selected?: string[] };
    if (!questionId || !Array.isArray(selected)) {
      res.status(400).json({ error: "Thiếu questionId hoặc đáp án đã chọn." });
      return;
    }

    const q = await Question.findOne({ id: questionId }).lean();
    if (!q) {
      res.status(404).json({ error: "Không tìm thấy câu hỏi." });
      return;
    }

    const s = [...new Set(selected.map((x) => x.toLowerCase()))].sort();
    const c = [...new Set(q.correct_answers.map((x) => x.toLowerCase()))].sort();
    const isCorrect = s.length === c.length && s.every((v, i) => v === c[i]);

    let mistakeRecord = await Mistake.findOne({ ownerId, questionId });

    if (!isCorrect) {
      if (mistakeRecord) {
        mistakeRecord.wrongCount += 1;
        mistakeRecord.correctStreak = 0;
        mistakeRecord.status = "learning";
        mistakeRecord.lastWrongAt = new Date();
        mistakeRecord.lastReviewedAt = new Date();
        await mistakeRecord.save();
      } else {
        mistakeRecord = await Mistake.create({
          ownerId,
          questionId,
          chapter: q.chapter,
          learningObjective: q.learning_objective,
          wrongCount: 1,
          correctStreak: 0,
          status: "learning",
          lastWrongAt: new Date(),
          lastReviewedAt: new Date(),
        });
      }
    } else if (mistakeRecord) {
      mistakeRecord.correctStreak += 1;
      mistakeRecord.lastReviewedAt = new Date();
      if (mistakeRecord.correctStreak >= 2) {
        mistakeRecord.status = "mastered";
      }
      await mistakeRecord.save();
    }

    res.json({
      isCorrect,
      correct_answers: q.correct_answers,
      explanation: q.explanation,
      explanation_vi: q.explanation_vi,
      explanation_images: q.explanation_images,
      learning_objective: q.learning_objective,
      knowledge: q.knowledge,
      mistake: mistakeRecord,
    });
  } catch (err) {
    console.error("[PRACTICE] answer error:", err);
    res.status(500).json({ error: "Không thể lưu kết quả câu hỏi." });
  }
});

// Reveal answers & explanations for multiple practice questions without recording mistakes
router.post("/practice/reveal-all", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { questionIds } = req.body as { questionIds?: unknown };
    if (!Array.isArray(questionIds)) {
      res.status(400).json({ error: "Thiếu danh sách questionIds." });
      return;
    }

    const ids = [...new Set(questionIds.filter((id): id is string => typeof id === "string" && id.trim().length > 0))].slice(0, 1000);
    if (ids.length === 0) {
      res.json({ answers: {} });
      return;
    }

    const questions = await Question.find({ id: { $in: ids } })
      .select("id correct_answers explanation explanation_vi explanation_images learning_objective knowledge")
      .lean();

    const answers: Record<string, {
      correct_answers: string[];
      explanation?: string | null;
      explanation_vi?: string | null;
      explanation_images?: string[];
      learning_objective?: string | null;
      knowledge?: string | null;
    }> = {};

    for (const q of questions) {
      answers[q.id] = {
        correct_answers: q.correct_answers,
        explanation: q.explanation,
        explanation_vi: q.explanation_vi,
        explanation_images: q.explanation_images,
        learning_objective: q.learning_objective,
        knowledge: q.knowledge,
      };
    }

    res.json({ answers });
  } catch (err) {
    console.error("[PRACTICE] reveal-all error:", err);
    res.status(500).json({ error: "Không thể tải tất cả đáp án." });
  }
});

async function translateChunkEnToVi(chunk: string): Promise<string> {
  const headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
  };

  // Provider 1: Google Translate gtx
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(
      chunk
    )}`;
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(7000) });
    if (res.ok) {
      const data = (await res.json()) as unknown[][];
      const segments = Array.isArray(data?.[0]) ? data[0] : [];
      const text = segments.map((seg) => (Array.isArray(seg) ? String(seg[0] || "") : "")).join("");
      if (text.trim()) return text;
    }
  } catch {
    // try fallback
  }

  // Provider 2: Google Translate clients5 endpoint
  try {
    const url2 = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=vi&q=${encodeURIComponent(
      chunk
    )}`;
    const res2 = await fetch(url2, { headers, signal: AbortSignal.timeout(7000) });
    if (res2.ok) {
      const data2 = (await res2.json()) as unknown;
      if (Array.isArray(data2) && typeof data2[0] === "string" && data2[0].trim()) {
        return data2[0];
      }
      if (Array.isArray(data2) && Array.isArray(data2[0])) {
        const text2 = (data2[0] as unknown[])
          .map((item) => (Array.isArray(item) ? String(item[0] || "") : String(item || "")))
          .join("");
        if (text2.trim()) return text2;
      }
    }
  } catch {
    // try fallback
  }

  // Provider 3: MyMemory public translation API (chunks <= 450 chars work best)
  const mmParts = chunk.length <= 450 ? [chunk] : chunk.match(/.{1,420}(?:\s+|$)/g) || [chunk];
  const mmOut: string[] = [];
  for (const part of mmParts) {
    const mmUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      part.trim()
    )}&langpair=en|vi`;
    const mmRes = await fetch(mmUrl, { headers, signal: AbortSignal.timeout(8000) });
    if (!mmRes.ok) {
      throw new Error(`Translation fallback error (${mmRes.status})`);
    }
    const mmData = (await mmRes.json()) as { responseData?: { translatedText?: string } };
    const tr = mmData?.responseData?.translatedText || "";
    if (!tr.trim()) {
      throw new Error("Empty translation from all providers");
    }
    mmOut.push(tr);
  }
  return mmOut.join(" ");
}

async function translateEnToVi(text: string): Promise<string> {
  const clean = text.trim();
  if (!clean) return "";
  if (clean.length <= 1200) {
    return translateChunkEnToVi(clean);
  }

  // Group paragraphs/lines into chunks <= 1200 chars so formatting stays intact
  const lines = clean.split("\n");
  const chunks: string[] = [];
  let buf = "";
  for (const line of lines) {
    if (buf && buf.length + line.length + 1 > 1200) {
      chunks.push(buf);
      buf = line;
    } else {
      buf = buf ? `${buf}\n${line}` : line;
    }
  }
  if (buf) chunks.push(buf);

  const out: string[] = [];
  for (const c of chunks) {
    if (c.length <= 1200) {
      out.push(await translateChunkEnToVi(c));
    } else {
      // Split overly long single line by sentence boundaries
      const parts = c.match(/.{1,1100}(?:\s+|$)/g) || [c];
      const translatedParts = await Promise.all(parts.map((p) => translateChunkEnToVi(p.trim())));
      out.push(translatedParts.join(" "));
    }
  }
  return out.join("\n");
}

// Translate full question, options, and explanation to Vietnamese (cached in MongoDB)
router.post("/practice/translate", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { questionId } = req.body as { questionId?: string };
    if (!questionId) {
      res.status(400).json({ error: "Thiếu questionId." });
      return;
    }

    const q = await Question.findOne({ id: questionId }).lean();
    if (!q) {
      res.status(404).json({ error: "Không tìm thấy câu hỏi." });
      return;
    }

    let questionVi = q.question_vi || null;
    let optionsVi = Array.isArray(q.options_vi) && q.options_vi.length === q.options.length ? q.options_vi : null;
    let explanationVi = q.explanation_vi || null;

    const updates: Record<string, unknown> = {};
    const tasks: Promise<void>[] = [];

    if (!questionVi && q.question) {
      tasks.push(
        translateEnToVi(q.question).then((tr) => {
          questionVi = tr;
          updates.question_vi = tr;
        })
      );
    }

    if (!optionsVi && Array.isArray(q.options) && q.options.length > 0) {
      tasks.push(
        Promise.all(
          q.options.map(async (opt) => ({
            key: opt.key,
            text: opt.text ? await translateEnToVi(opt.text) : "",
          }))
        ).then((trOpts) => {
          optionsVi = trOpts;
          updates.options_vi = trOpts;
        })
      );
    }

    if (!explanationVi && q.explanation) {
      tasks.push(
        translateEnToVi(q.explanation).then((tr) => {
          explanationVi = tr;
          updates.explanation_vi = tr;
        })
      );
    }

    if (tasks.length > 0) {
      await Promise.all(tasks);
      await Question.updateOne({ id: questionId }, { $set: updates });
    }

    res.json({
      question_vi: questionVi,
      options_vi: optionsVi || [],
      explanation_vi: explanationVi,
    });
  } catch (err) {
    console.error("[PRACTICE] translate error:", err);
    res.status(502).json({ error: "Không thể dịch câu hỏi sang Tiếng Việt lúc này. Vui lòng thử lại." });
  }
});

// List mistakes / bookmarked / noted questions enriched with question content
router.get("/mistakes", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const ownerId = req.ownerId!;
    const { status, bookmarked, chapter, all_notes } = req.query as Record<string, string | undefined>;

    const filter: Record<string, unknown> = { ownerId };
    if (all_notes === "true") {
      // Return all records with notes or bookmarks (used to hydrate practice view)
    } else if (bookmarked === "true") {
      filter.bookmarked = true;
    } else if (status === "learning") {
      filter.status = "learning";
      filter.wrongCount = { $gt: 0 };
    } else if (status === "mastered") {
      filter.status = "mastered";
    }
    if (chapter) filter.chapter = chapter;

    const records = await Mistake.find(filter).sort({ lastWrongAt: -1, updatedAt: -1 }).lean();
    if (all_notes === "true") {
      res.json({
        total: records.length,
        items: records.map((r) => ({
          questionId: r.questionId,
          bookmarked: r.bookmarked,
          note: r.note || "",
          status: r.status,
          wrongCount: r.wrongCount,
        })),
      });
      return;
    }

    const qIds = records.map((r) => r.questionId);
    const questions = await Question.find({ id: { $in: qIds } }).lean();
    const qMap = new Map(questions.map((q) => [q.id, q]));

    const items = records
      .map((r) => ({
        ...r,
        questionData: qMap.get(r.questionId) || null,
      }))
      .filter((x) => x.questionData !== null);

    res.json({ total: items.length, items });
  } catch (err) {
    console.error("[MISTAKES] list error:", err);
    res.status(500).json({ error: "Không thể tải kho câu sai." });
  }
});

// Update bookmark, personal note, or mastered status
router.patch("/mistakes/:questionId", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const ownerId = req.ownerId!;
    const questionId = decodeURIComponent(String(req.params.questionId));
    const { bookmarked, note, status } = req.body as {
      bookmarked?: boolean;
      note?: string;
      status?: "learning" | "mastered";
    };

    const q = await Question.findOne({ id: questionId }).lean();
    if (!q) {
      res.status(404).json({ error: "Không tìm thấy câu hỏi." });
      return;
    }

    const update: Record<string, unknown> = {
      chapter: q.chapter,
      learningObjective: q.learning_objective,
    };
    if (typeof bookmarked === "boolean") update.bookmarked = bookmarked;
    if (typeof note === "string") update.note = note.trim();
    if (status === "learning" || status === "mastered") update.status = status;

    const doc = await Mistake.findOneAndUpdate(
      { ownerId, questionId },
      { $set: update },
      { upsert: true, new: true }
    );
    res.json({ mistake: doc });
  } catch (err) {
    console.error("[MISTAKES] patch error:", err);
    res.status(500).json({ error: "Không thể cập nhật trạng thái hoặc ghi chú." });
  }
});

// Dashboard stats overview (returns public counts if not logged in, full personal stats when logged in)
router.get("/stats/overview", resolveIdentity, async (req: AuthRequest, res: Response) => {
  try {
    const [totalQuestions, chapterCounts] = await Promise.all([
      Question.countDocuments(),
      Question.aggregate([
        { $group: { _id: "$chapter", total: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]),
    ]);

    if (!req.userId || req.isGuest) {
      res.json({
        requiresAuth: true,
        totalQuestions,
        examsTaken: 0,
        passedExams: 0,
        avgScore: 0,
        learningMistakes: 0,
        masteredMistakes: 0,
        bookmarkedCount: 0,
        recentExams: [],
        chapterStats: chapterCounts.map((c) => ({
          chapter: c._id || "Other",
          bankTotal: c.total,
          answered: 0,
          correct: 0,
          accuracy: null,
        })),
      });
      return;
    }

    const ownerId = req.ownerId!;
    const [exams, learningMistakes, masteredMistakes, bookmarkedCount] = await Promise.all([
      ExamSession.find({ ownerId, status: "submitted" }).sort({ submittedAt: -1 }).lean(),
      Mistake.countDocuments({ ownerId, status: "learning", wrongCount: { $gt: 0 } }),
      Mistake.countDocuments({ ownerId, status: "mastered" }),
      Mistake.countDocuments({ ownerId, bookmarked: true }),
    ]);

    const passedExams = exams.filter((e) => e.passed).length;
    const avgScore =
      exams.length > 0
        ? Math.round((exams.reduce((acc, e) => acc + e.percentage, 0) / exams.length) * 10) / 10
        : 0;

    const chPerf: Record<string, { correct: number; total: number }> = {};
    for (const ex of exams) {
      for (const cb of ex.chapterBreakdown || []) {
        if (!chPerf[cb.chapter]) chPerf[cb.chapter] = { correct: 0, total: 0 };
        chPerf[cb.chapter].correct += cb.correct;
        chPerf[cb.chapter].total += cb.total;
      }
    }

    const chapterStats = chapterCounts.map((c) => {
      const p = chPerf[c._id] || { correct: 0, total: 0 };
      return {
        chapter: c._id || "Other",
        bankTotal: c.total,
        answered: p.total,
        correct: p.correct,
        accuracy: p.total > 0 ? Math.round((p.correct / p.total) * 100) : null,
      };
    });

    res.json({
      requiresAuth: false,
      totalQuestions,
      examsTaken: exams.length,
      passedExams,
      avgScore,
      learningMistakes,
      masteredMistakes,
      bookmarkedCount,
      recentExams: exams.slice(0, 5).map((e) => ({
        _id: e._id,
        title: e.title,
        score: e.score,
        total: e.total,
        percentage: e.percentage,
        passed: e.passed,
        submittedAt: e.submittedAt,
      })),
      chapterStats,
    });
  } catch (err) {
    console.error("[STATS] overview error:", err);
    res.status(500).json({ error: "Không thể tải thống kê tổng quan." });
  }
});

export default router;
