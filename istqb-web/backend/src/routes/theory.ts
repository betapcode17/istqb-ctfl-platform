import { Router, Request, Response } from "express";
import { Theory } from "../models/Theory";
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
  if (!req.userId) {
    res.json({ completedTheory: [] });
    return;
  }
  const user = await User.findById(req.userId).select("completedTheory").lean();
  res.json({ completedTheory: user?.completedTheory || [] });
});

router.post("/progress", requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { itemId, completed = true } = req.body as { itemId?: string; completed?: boolean };
    if (!itemId) {
      res.status(400).json({ error: "Thiếu itemId." });
      return;
    }
    const update = completed
      ? { $addToSet: { completedTheory: itemId } }
      : { $pull: { completedTheory: itemId } };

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
