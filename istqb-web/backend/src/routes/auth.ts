import { Router, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User";
import { ExamSession } from "../models/ExamSession";
import { Mistake } from "../models/Mistake";
import { AuthRequest, resolveIdentity } from "../middleware/identity";

const router = Router();

const DEFAULT_ADMIN_EMAILS = new Set(
  (process.env.ADMIN_EMAILS || "quocdat19991712@gmail.com")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
);

function signToken(userId: string, role: "user" | "admin"): string {
  const secret = process.env.JWT_SECRET || "dev-secret";
  return jwt.sign({ userId, role }, secret, { expiresIn: "30d" });
}

async function migrateGuestData(guestId: string | undefined, userId: string): Promise<void> {
  if (!guestId) return;
  const fromOwner = `guest:${guestId}`;
  const toOwner = `user:${userId}`;

  await ExamSession.updateMany({ ownerId: fromOwner }, { $set: { ownerId: toOwner } });

  const guestMistakes = await Mistake.find({ ownerId: fromOwner });
  for (const gm of guestMistakes) {
    const existing = await Mistake.findOne({ ownerId: toOwner, questionId: gm.questionId });
    if (existing) {
      existing.wrongCount += gm.wrongCount;
      existing.bookmarked = existing.bookmarked || gm.bookmarked;
      if (!existing.note && gm.note) existing.note = gm.note;
      await existing.save();
      await gm.deleteOne();
    } else {
      gm.ownerId = toOwner;
      await gm.save();
    }
  }
}

router.post("/register", async (req, res: Response) => {
  try {
    const { email, password, name, guestId } = req.body as {
      email?: string;
      password?: string;
      name?: string;
      guestId?: string;
    };
    if (!email || !password || !name) {
      res.status(400).json({ error: "Vui lòng nhập đầy đủ tên, email và mật khẩu." });
      return;
    }
    if (password.length < 6) {
      res.status(400).json({ error: "Mật khẩu phải có ít nhất 6 ký tự." });
      return;
    }
    const cleanEmail = email.toLowerCase().trim();
    const existing = await User.findOne({ email: cleanEmail });
    if (existing) {
      res.status(409).json({ error: "Email này đã được đăng ký." });
      return;
    }

    const adminCount = await User.countDocuments({ role: "admin" });
    const role: "user" | "admin" =
      DEFAULT_ADMIN_EMAILS.has(cleanEmail) || adminCount === 0 ? "admin" : "user";

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      email: cleanEmail,
      passwordHash,
      name: name.trim(),
      role,
      completedTheory: [],
    });
    await migrateGuestData(guestId, String(user._id));
    const token = signToken(String(user._id), user.role);
    res.status(201).json({
      token,
      user: {
        id: String(user._id),
        email: user.email,
        name: user.name,
        role: user.role,
        completedTheory: user.completedTheory,
      },
    });
  } catch (err) {
    console.error("[AUTH] register error:", err);
    res.status(500).json({ error: "Không thể đăng ký tài khoản." });
  }
});

router.post("/login", async (req, res: Response) => {
  try {
    const { email, password, guestId } = req.body as {
      email?: string;
      password?: string;
      guestId?: string;
    };
    if (!email || !password) {
      res.status(400).json({ error: "Vui lòng nhập email và mật khẩu." });
      return;
    }
    const cleanEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: cleanEmail });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      res.status(401).json({ error: "Email hoặc mật khẩu không đúng." });
      return;
    }
    if (DEFAULT_ADMIN_EMAILS.has(cleanEmail) && user.role !== "admin") {
      user.role = "admin";
      await user.save();
    }
    await migrateGuestData(guestId, String(user._id));
    const token = signToken(String(user._id), user.role || "user");
    res.json({
      token,
      user: {
        id: String(user._id),
        email: user.email,
        name: user.name,
        role: user.role || "user",
        completedTheory: user.completedTheory || [],
      },
    });
  } catch (err) {
    console.error("[AUTH] login error:", err);
    res.status(500).json({ error: "Không thể đăng nhập." });
  }
});

router.get("/me", resolveIdentity, async (req: AuthRequest, res: Response) => {
  if (!req.userId) {
    res.json({ user: null, isGuest: true });
    return;
  }
  const user = await User.findById(req.userId).select("_id email name role completedTheory");
  if (!user) {
    res.json({ user: null, isGuest: true });
    return;
  }
  res.json({
    user: {
      id: String(user._id),
      email: user.email,
      name: user.name,
      role: user.role || "user",
      completedTheory: user.completedTheory || [],
    },
    isGuest: false,
  });
});

export default router;
