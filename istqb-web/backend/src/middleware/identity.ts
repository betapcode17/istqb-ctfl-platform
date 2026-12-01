import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/User";

export interface AuthRequest extends Request {
  ownerId?: string;
  userId?: string;
  userRole?: "user" | "admin";
  isGuest?: boolean;
}

export function resolveIdentity(req: AuthRequest, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.slice(7);
    try {
      const secret = process.env.JWT_SECRET || "dev-secret";
      const decoded = jwt.verify(token, secret) as { userId: string; role?: "user" | "admin" };
      req.userId = decoded.userId;
      req.userRole = decoded.role || "user";
      req.ownerId = `user:${decoded.userId}`;
      req.isGuest = false;
      return next();
    } catch {
      // Fallback to guest if token invalid/expired
    }
  }

  const guestId = (req.headers["x-guest-id"] as string)?.trim();
  if (guestId) {
    req.ownerId = `guest:${guestId}`;
    req.isGuest = true;
  } else {
    req.ownerId = "guest:anonymous";
    req.isGuest = true;
  }
  next();
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction): void {
  resolveIdentity(req, res, () => {
    if (!req.userId || req.isGuest) {
      res.status(401).json({ error: "Vui lòng đăng nhập để làm bài trắc nghiệm và lưu tiến độ." });
      return;
    }
    next();
  });
}

export async function requireAdmin(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  if (!req.userId) {
    res.status(401).json({ error: "Vui lòng đăng nhập." });
    return;
  }
  try {
    const user = await User.findById(req.userId).select("role email").lean();
    if (!user || user.role !== "admin") {
      res.status(403).json({ error: "Bạn không có quyền truy cập trang Quản trị (Admin)." });
      return;
    }
    req.userRole = "admin";
    next();
  } catch (err) {
    console.error("[AUTH] requireAdmin error:", err);
    res.status(500).json({ error: "Lỗi xác thực quyền Admin." });
  }
}
