import { Router, Response } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User";
import { Question } from "../models/Question";
import { ExamSet } from "../models/ExamSet";
import { ExamSession } from "../models/ExamSession";
import { Mistake } from "../models/Mistake";
import { AuthRequest, requireAuth, requireAdmin } from "../middleware/identity";
import { ensureExamSetsSynced } from "./questions";

const router = Router();
router.use(requireAuth, requireAdmin);

// ==================== USER MANAGEMENT ====================
router.get("/users", async (_req: AuthRequest, res: Response) => {
  try {
    const [users, examCounts, mistakeCounts] = await Promise.all([
      User.find().select("-passwordHash").sort({ createdAt: -1 }).lean(),
      ExamSession.aggregate([
        { $match: { status: "submitted" } },
        { $group: { _id: "$ownerId", count: { $sum: 1 }, avgScore: { $avg: "$percentage" } } },
      ]),
      Mistake.aggregate([
        { $match: { wrongCount: { $gt: 0 } } },
        { $group: { _id: "$ownerId", count: { $sum: 1 } } },
      ]),
    ]);

    const exMap = new Map(examCounts.map((e) => [e._id, e]));
    const mkMap = new Map(mistakeCounts.map((m) => [m._id, m.count]));

    res.json({
      users: users.map((u) => {
        const ownerKey = `user:${String(u._id)}`;
        const ex = exMap.get(ownerKey);
        return {
          id: String(u._id),
          name: u.name,
          email: u.email,
          role: u.role || "user",
          completedTheoryCount: (u.completedTheory || []).length,
          examsTaken: ex?.count || 0,
          avgScore: ex?.avgScore ? Math.round(ex.avgScore * 10) / 10 : 0,
          mistakesCount: mkMap.get(ownerKey) || 0,
          createdAt: (u as unknown as { createdAt?: Date }).createdAt,
        };
      }),
    });
  } catch (err) {
    console.error("[ADMIN] list users error:", err);
    res.status(500).json({ error: "Không thể tải danh sách người dùng." });
  }
});

router.patch("/users/:id", async (req: AuthRequest, res: Response) => {
  try {
    const { name, role, password } = req.body as {
      name?: string;
      role?: "user" | "admin";
      password?: string;
    };
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404).json({ error: "Không tìm thấy người dùng." });
      return;
    }
    if (String(user._id) === req.userId && role === "user") {
      res.status(400).json({ error: "Không thể tự hạ quyền Admin của chính bạn." });
      return;
    }
    if (name && name.trim()) user.name = name.trim();
    if (role === "user" || role === "admin") user.role = role;
    if (password && password.length >= 6) {
      user.passwordHash = await bcrypt.hash(password, 10);
    }
    await user.save();
    res.json({
      user: { id: String(user._id), name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("[ADMIN] update user error:", err);
    res.status(500).json({ error: "Không thể cập nhật người dùng." });
  }
});

router.delete("/users/:id", async (req: AuthRequest, res: Response) => {
  try {
    if (req.params.id === req.userId) {
      res.status(400).json({ error: "Không thể tự xóa tài khoản đang đăng nhập." });
      return;
    }
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: "Không tìm thấy người dùng." });
      return;
    }
    const ownerKey = `user:${req.params.id}`;
    await Promise.all([
      ExamSession.deleteMany({ ownerId: ownerKey }),
      Mistake.deleteMany({ ownerId: ownerKey }),
    ]);
    res.json({ ok: true });
  } catch (err) {
    console.error("[ADMIN] delete user error:", err);
    res.status(500).json({ error: "Không thể xóa người dùng." });
  }
});

// ==================== QUESTION MANAGEMENT ====================
router.get("/questions", async (req: AuthRequest, res: Response) => {
  try {
    const {
      chapter,
      source_exam,
      k_level,
      search,
      page = "1",
      limit = "30",
    } = req.query as Record<string, string | undefined>;

    const andConds: Record<string, unknown>[] = [];
    if (chapter) andConds.push({ chapter });
    if (source_exam) {
      andConds.push({ $or: [{ source_exam }, { "also_in_exams.source_exam": source_exam }] });
    }
    if (k_level) andConds.push({ k_level });
    if (search && search.trim()) {
      const rx = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      andConds.push({
        $or: [{ question: rx }, { learning_objective: rx }, { id: rx }, { knowledge: rx }],
      });
    }
    const filter = andConds.length > 0 ? { $and: andConds } : {};
    const lim = Math.min(Math.max(parseInt(limit, 10) || 30, 1), 200);
    const pg = Math.max(parseInt(page, 10) || 1, 1);

    const [total, questions] = await Promise.all([
      Question.countDocuments(filter),
      Question.find(filter)
        .sort({ createdAt: -1, source_exam: 1, question_number: 1 })
        .skip((pg - 1) * lim)
        .limit(lim)
        .lean(),
    ]);

    res.json({ total, page: pg, limit: lim, questions });
  } catch (err) {
    console.error("[ADMIN] list questions error:", err);
    res.status(500).json({ error: "Không thể tải câu hỏi." });
  }
});

router.post("/questions", async (req: AuthRequest, res: Response) => {
  try {
    const body = req.body as Record<string, unknown>;
    const questionText = String(body.question || "").trim();
    const sourceExam = String(body.source_exam || "custom_exam").trim();
    const options = Array.isArray(body.options) ? body.options : [];
    const correctAnswers = Array.isArray(body.correct_answers)
      ? body.correct_answers.map((x) => String(x).toLowerCase())
      : [];

    if (!questionText || options.length < 2 || correctAnswers.length === 0) {
      res.status(400).json({ error: "Vui lòng nhập nội dung câu hỏi, ít nhất 2 lựa chọn và đáp án đúng." });
      return;
    }

    await ensureExamSetsSynced();
    const examMeta = await ExamSet.findOne({ source_exam: sourceExam }).lean();
    const sourceLabel =
      String(body.source_label || "").trim() || examMeta?.source_label || sourceExam;

    if (!examMeta) {
      await ExamSet.create({
        source_exam: sourceExam,
        source_label: sourceLabel,
        durationMinutes: 60,
        isPublished: true,
      });
    }

    const existingCount = await Question.countDocuments({ source_exam: sourceExam });
    const qNum = String(body.question_number || existingCount + 1);
    const qid =
      String(body.id || "").trim() ||
      `custom-${sourceExam}-${Date.now().toString(36)}`;

    const created = await Question.create({
      id: qid,
      source_exam: sourceExam,
      source_label: sourceLabel,
      source_files: ["Admin Portal"],
      question_number: qNum,
      is_appendix: false,
      language: String(body.language || "en"),
      question: questionText,
      tables: Array.isArray(body.tables) ? body.tables : [],
      images: Array.isArray(body.images) ? body.images : [],
      options,
      select_count: Number(body.select_count) || correctAnswers.length || 1,
      correct_answers: correctAnswers,
      explanation: body.explanation ? String(body.explanation) : null,
      explanation_vi: body.explanation_vi ? String(body.explanation_vi) : null,
      explanation_images: [],
      learning_objective: body.learning_objective ? String(body.learning_objective).trim() : null,
      k_level: body.k_level ? String(body.k_level).trim() : null,
      chapter: body.chapter ? String(body.chapter).trim() : "Chapter 1",
      knowledge: body.knowledge ? String(body.knowledge).trim() : null,
      points: Number(body.points) || 1,
      also_in_exams: [],
    });

    res.status(201).json({ question: created });
  } catch (err) {
    console.error("[ADMIN] create question error:", err);
    res.status(500).json({ error: "Không thể thêm câu hỏi mới." });
  }
});

router.put("/questions/:id", async (req: AuthRequest, res: Response) => {
  try {
    const body = req.body as Record<string, unknown>;
    const q = await Question.findOne({ id: req.params.id });
    if (!q) {
      res.status(404).json({ error: "Không tìm thấy câu hỏi." });
      return;
    }

    const fields = [
      "question",
      "options",
      "select_count",
      "correct_answers",
      "explanation",
      "explanation_vi",
      "learning_objective",
      "k_level",
      "chapter",
      "knowledge",
      "source_exam",
      "source_label",
      "question_number",
    ] as const;

    for (const f of fields) {
      if (body[f] !== undefined) {
        (q as unknown as Record<string, unknown>)[f] = body[f];
      }
    }
    await q.save();
    res.json({ question: q });
  } catch (err) {
    console.error("[ADMIN] update question error:", err);
    res.status(500).json({ error: "Không thể cập nhật câu hỏi." });
  }
});

router.delete("/questions/:id", async (req: AuthRequest, res: Response) => {
  try {
    const deleted = await Question.findOneAndDelete({ id: req.params.id });
    if (!deleted) {
      res.status(404).json({ error: "Không tìm thấy câu hỏi." });
      return;
    }
    await Mistake.deleteMany({ questionId: req.params.id });
    res.json({ ok: true });
  } catch (err) {
    console.error("[ADMIN] delete question error:", err);
    res.status(500).json({ error: "Không thể xóa câu hỏi." });
  }
});

// ==================== EXAM SET MANAGEMENT ====================
router.get("/exams", async (_req: AuthRequest, res: Response) => {
  try {
    await ensureExamSetsSynced();
    const [examSets, rawCounts, alsoCounts] = await Promise.all([
      ExamSet.find().sort({ order: 1, source_exam: 1 }).lean(),
      Question.aggregate([{ $group: { _id: "$source_exam", count: { $sum: 1 } } }]),
      Question.aggregate([
        { $unwind: "$also_in_exams" },
        { $group: { _id: "$also_in_exams.source_exam", count: { $sum: 1 } } },
      ]),
    ]);

    const countMap = new Map<string, number>();
    for (const r of rawCounts) countMap.set(r._id, (countMap.get(r._id) || 0) + r.count);
    for (const a of alsoCounts) countMap.set(a._id, (countMap.get(a._id) || 0) + a.count);

    res.json({
      exams: examSets.map((e) => ({
        ...e,
        questionCount: countMap.get(e.source_exam) || 0,
      })),
    });
  } catch (err) {
    console.error("[ADMIN] list exams error:", err);
    res.status(500).json({ error: "Không thể tải danh sách đề thi." });
  }
});

router.post("/exams", async (req: AuthRequest, res: Response) => {
  try {
    const { source_exam, source_label, description = "", durationMinutes = 60, isPublished = true, questionIds = [] } =
      req.body as {
        source_exam?: string;
        source_label?: string;
        description?: string;
        durationMinutes?: number;
        isPublished?: boolean;
        questionIds?: string[];
      };

    if (!source_label || !source_label.trim()) {
      res.status(400).json({ error: "Vui lòng nhập tên bộ đề." });
      return;
    }

    const slug = (source_exam || source_label)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");

    const exists = await ExamSet.findOne({ source_exam: slug });
    if (exists) {
      res.status(409).json({ error: `Mã đề '${slug}' đã tồn tại.` });
      return;
    }

    const maxOrder = await ExamSet.findOne().sort({ order: -1 }).select("order").lean();
    const created = await ExamSet.create({
      source_exam: slug,
      source_label: source_label.trim(),
      description: description.trim(),
      durationMinutes: Number(durationMinutes) || 60,
      isPublished: Boolean(isPublished),
      order: (maxOrder?.order || 100) + 1,
    });

    if (Array.isArray(questionIds) && questionIds.length > 0) {
      await Promise.all(
        questionIds.map((qid, i) =>
          Question.updateOne(
            { id: qid, source_exam: { $ne: slug } },
            {
              $push: {
                also_in_exams: {
                  id: `${slug}-${i + 1}`,
                  source_exam: slug,
                  source_label: created.source_label,
                  question_number: String(i + 1),
                },
              },
            }
          )
        )
      );
    }

    res.status(201).json({ exam: created });
  } catch (err) {
    console.error("[ADMIN] create exam error:", err);
    res.status(500).json({ error: "Không thể tạo đề thi mới." });
  }
});

router.put("/exams/:source_exam", async (req: AuthRequest, res: Response) => {
  try {
    const slug = String(req.params.source_exam);
    const { source_label, description, durationMinutes, isPublished, attachQuestionIds, detachQuestionId } =
      req.body as {
        source_label?: string;
        description?: string;
        durationMinutes?: number;
        isPublished?: boolean;
        attachQuestionIds?: string[];
        detachQuestionId?: string;
      };

    const exam = await ExamSet.findOne({ source_exam: slug });
    if (!exam) {
      res.status(404).json({ error: "Không tìm thấy đề thi." });
      return;
    }

    if (source_label && source_label.trim()) {
      exam.source_label = source_label.trim();
      await Question.updateMany(
        { source_exam: slug },
        { $set: { source_label: exam.source_label } }
      );
    }
    if (typeof description === "string") exam.description = description;
    if (typeof durationMinutes === "number") exam.durationMinutes = durationMinutes;
    if (typeof isPublished === "boolean") exam.isPublished = isPublished;
    await exam.save();

    if (Array.isArray(attachQuestionIds) && attachQuestionIds.length > 0) {
      await Promise.all(
        attachQuestionIds.map((qid, i) =>
          Question.updateOne(
            { id: qid, source_exam: { $ne: slug }, "also_in_exams.source_exam": { $ne: slug } },
            {
              $push: {
                also_in_exams: {
                  id: `${slug}-${Date.now()}-${i}`,
                  source_exam: slug,
                  source_label: exam.source_label,
                  question_number: String(i + 1),
                },
              },
            }
          )
        )
      );
    }

    if (detachQuestionId) {
      await Question.updateOne(
        { id: detachQuestionId },
        { $pull: { also_in_exams: { source_exam: slug } } }
      );
    }

    res.json({ exam });
  } catch (err) {
    console.error("[ADMIN] update exam error:", err);
    res.status(500).json({ error: "Không thể cập nhật đề thi." });
  }
});

router.delete("/exams/:source_exam", async (req: AuthRequest, res: Response) => {
  try {
    const slug = String(req.params.source_exam);
    await ExamSet.deleteOne({ source_exam: slug });
    await Question.updateMany({}, { $pull: { also_in_exams: { source_exam: slug } } });
    if (req.query.deleteQuestions === "true") {
      await Question.deleteMany({ source_exam: slug });
    }
    res.json({ ok: true });
  } catch (err) {
    console.error("[ADMIN] delete exam error:", err);
    res.status(500).json({ error: "Không thể xóa đề thi." });
  }
});

// ==================== RECENT SESSIONS OVERVIEW ====================
router.get("/sessions", async (_req: AuthRequest, res: Response) => {
  try {
    const sessions = await ExamSession.find({ status: "submitted" })
      .sort({ submittedAt: -1 })
      .limit(50)
      .select("-answers -questionIds")
      .lean();

    const userIds = sessions
      .map((s) => s.ownerId)
      .filter((o) => o.startsWith("user:"))
      .map((o) => o.replace("user:", ""));

    const users = await User.find({ _id: { $in: userIds } }).select("name email").lean();
    const uMap = new Map(users.map((u) => [`user:${String(u._id)}`, u]));

    res.json({
      sessions: sessions.map((s) => ({
        ...s,
        user: uMap.get(s.ownerId) || null,
      })),
    });
  } catch (err) {
    console.error("[ADMIN] sessions error:", err);
    res.status(500).json({ error: "Không thể tải lịch sử thi hệ thống." });
  }
});

export default router;
