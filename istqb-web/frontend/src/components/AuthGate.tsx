"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Lock, LogIn, UserPlus } from "lucide-react";
import { getAuthToken, getStoredUser, openAuthModal } from "@/lib/api";

interface AuthGateProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

export function AuthGate({
  children,
  title = "Đăng nhập để làm bài trắc nghiệm",
  description = "Người dùng chưa đăng nhập chỉ có thể xem tài liệu Lý thuyết. Vui lòng đăng nhập hoặc tạo tài khoản miễn phí để luyện đề, thi thử và lưu câu sai.",
}: AuthGateProps) {
  const [ready, setReady] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const sync = () => {
      const hasAuth = Boolean(getAuthToken() && getStoredUser());
      setLoggedIn(hasAuth);
      setReady(true);
    };
    sync();
    window.addEventListener("istqb-auth-changed", sync);
    return () => window.removeEventListener("istqb-auth-changed", sync);
  }, []);

  if (!ready) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
        Đang kiểm tra trạng thái đăng nhập...
      </div>
    );
  }

  if (!loggedIn) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
          <Lock className="h-7 w-7" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => openAuthModal("login")}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <LogIn className="h-4 w-4" /> Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => openAuthModal("register")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <UserPlus className="h-4 w-4" /> Tạo tài khoản
          </button>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <Link
            href="/theory"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            <BookOpen className="h-4 w-4" /> Xem trang Ôn tập Lý thuyết 6 chương (không cần đăng nhập) →
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
