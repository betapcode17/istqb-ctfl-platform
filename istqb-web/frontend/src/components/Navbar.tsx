"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CheckSquare,
  Clock,
  GitBranch,
  GraduationCap,
  History,
  LayoutDashboard,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
  User,
  LogOut,
  X,
} from "lucide-react";
import {
  apiFetch,
  clearAuthSession,
  getAuthToken,
  getGuestId,
  getStoredUser,
  setAuthSession,
} from "@/lib/api";
import { UserProfile } from "@/types/istqb";

const NAV_ITEMS = [
  { href: "/", label: "Tổng quan", icon: LayoutDashboard },
  { href: "/practice", label: "Luyện tập", icon: CheckSquare },
  { href: "/exam", label: "Thi thử", icon: Clock },
  { href: "/mistakes", label: "Kho câu sai", icon: RotateCcw },
  { href: "/theory", label: "Lý thuyết", icon: BookOpen },
  { href: "/mindmap", label: "Sơ đồ tư duy", icon: GitBranch },
  { href: "/history", label: "Lịch sử", icon: History },
];

export function Navbar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authModal, setAuthModal] = useState<"login" | "register" | null>(null);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [authErr, setAuthErr] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("istqb_theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
    setUser(getStoredUser());

    // Refresh /api/auth/me to keep role & completedTheory up-to-date
    const tok = getAuthToken();
    if (tok) {
      apiFetch<{ user: UserProfile | null; isGuest: boolean }>("/api/auth/me")
        .then((res) => {
          if (res.user) {
            setAuthSession(tok, res.user);
            setUser(res.user);
          } else {
            clearAuthSession();
          }
        })
        .catch(() => {});
    }

    const sync = () => setUser(getStoredUser());
    const onOpenAuth = (e: Event) => {
      const mode = (e as CustomEvent<"login" | "register">).detail || "login";
      setAuthErr(null);
      setAuthModal(mode);
    };
    window.addEventListener("istqb-auth-changed", sync);
    window.addEventListener("istqb-open-auth", onOpenAuth);
    return () => {
      window.removeEventListener("istqb-auth-changed", sync);
      window.removeEventListener("istqb-open-auth", onOpenAuth);
    };
  }, []);

  useEffect(() => {
    if (!authModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAuthModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [authModal]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("istqb_theme", next ? "dark" : "light");
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthErr(null);
    setSubmitting(true);
    try {
      const endpoint = authModal === "register" ? "/api/auth/register" : "/api/auth/login";
      const res = await apiFetch<{ token: string; user: UserProfile }>(endpoint, {
        method: "POST",
        body: JSON.stringify({ ...form, guestId: getGuestId() }),
      });
      setAuthSession(res.token, res.user);
      setAuthModal(null);
      setForm({ name: "", email: "", password: "" });
    } catch (err: unknown) {
      setAuthErr(err instanceof Error ? err.message : "Đã có lỗi xảy ra");
    } finally {
      setSubmitting(false);
    }
  };

  const allNavItems =
    user?.role === "admin"
      ? [...NAV_ITEMS, { href: "/admin", label: "Dashboard", icon: ShieldCheck }]
      : NAV_ITEMS;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="leading-tight whitespace-nowrap">
              <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                ISTQB CTFL v4.0
              </div>
              <div className="text-[11px] font-medium text-slate-500">Luyện đề & Lý thuyết</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-0.5 md:flex lg:gap-1">
            {allNavItems.map(({ href, label, icon: Icon }) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition lg:px-3 ${
                    active
                      ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Đổi giao diện sáng/tối"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {user ? (
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium dark:border-slate-700">
                <User className="h-3.5 w-3.5 text-indigo-600" />
                <span className="max-w-[110px] truncate text-slate-800 dark:text-slate-200">{user.name}</span>
                {user.role === "admin" && (
                  <Link
                    href="/admin"
                    title="Mở Admin Dashboard"
                    className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700 transition hover:bg-indigo-600 hover:text-white dark:bg-indigo-500/20 dark:text-indigo-300 dark:hover:bg-indigo-600 dark:hover:text-white"
                  >
                    ADMIN
                  </Link>
                )}
                <button
                  type="button"
                  onClick={clearAuthSession}
                  className="text-slate-400 hover:text-rose-500"
                  title="Đăng xuất"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModal("login")}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700 dark:bg-indigo-600 dark:hover:bg-indigo-500"
              >
                Đăng nhập
              </button>
            )}
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="flex gap-1 overflow-x-auto border-t border-slate-100 px-3 py-2 md:hidden dark:border-slate-800">
          {allNavItems.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                  active
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </Link>
            );
          })}
        </div>
      </header>

      {/* Login / Register Modal — click outside or press Esc to close */}
      {authModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setAuthModal(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {authModal === "login" ? "Đăng nhập để luyện đề" : "Tạo tài khoản học tập"}
              </h2>
              <button onClick={() => setAuthModal(null)} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Lưu lịch sử thi thử, kho câu sai, ghi chú cá nhân và tiến độ lý thuyết trên mọi thiết bị.
            </p>

            <form onSubmit={handleAuthSubmit} className="mt-4 space-y-3">
              {authModal === "register" && (
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">Họ tên</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                    placeholder="Nguyễn Văn A"
                  />
                </div>
              )}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">Mật khẩu</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  placeholder="Tối thiểu 6 ký tự"
                />
              </div>

              {authErr && <p className="text-xs font-medium text-rose-600">{authErr}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {submitting ? "Đang xử lý..." : authModal === "login" ? "Đăng nhập" : "Đăng ký"}
              </button>
            </form>

            <div className="mt-4 text-center text-xs text-slate-500">
              {authModal === "login" ? (
                <>
                  Chưa có tài khoản?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthErr(null);
                      setAuthModal("register");
                    }}
                    className="font-semibold text-indigo-600 hover:underline"
                  >
                    Đăng ký ngay
                  </button>
                </>
              ) : (
                <>
                  Đã có tài khoản?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthErr(null);
                      setAuthModal("login");
                    }}
                    className="font-semibold text-indigo-600 hover:underline"
                  >
                    Đăng nhập
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
