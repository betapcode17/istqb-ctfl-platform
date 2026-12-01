"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { apiFetch, openAuthModal } from "@/lib/api";
import { StatsOverview } from "@/types/istqb";

const CHAPTER_LABELS: Record<string, string> = {
  "Chapter 1": "Chương 1: Cơ sở của Kiểm thử",
  "Chapter 2": "Chương 2: Kiểm thử trong SDLC",
  "Chapter 3": "Chương 3: Kiểm thử Tĩnh",
  "Chapter 4": "Chương 4: Phân tích & Thiết kế Test",
  "Chapter 5": "Chương 5: Quản lý Hoạt động Kiểm thử",
  "Chapter 6": "Chương 6: Công cụ Hỗ trợ Kiểm thử",
};

export default function DashboardPage() {
  const [stats, setStats] = useState<StatsOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadStats = () => {
    setLoading(true);
    apiFetch<StatsOverview>("/api/stats/overview")
      .then(setStats)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadStats();
    window.addEventListener("istqb-auth-changed", loadStats);
    return () => window.removeEventListener("istqb-auth-changed", loadStats);
  }, []);

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-slate-900 p-6 text-white shadow-lg sm:p-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Chuẩn ISTQB CTFL Syllabus v4.0 / v4.0.1
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            Luyện thi ISTQB thông minh — Học sâu, sửa lỗi sai triệt để
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-indigo-100 sm:text-base">
            Ngân hàng {stats?.totalQuestions || 604} câu hỏi đã lọc trùng, giải thích chi tiết song ngữ,
            chế độ thi thử chuẩn 60 phút, tự động lưu câu sai để ôn lại và lý thuyết tóm tắt 6 chương tiếng Việt.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/practice"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-indigo-700 shadow-xs transition hover:bg-indigo-50"
            >
              <CheckCircle2 className="h-4 w-4" />
              Luyện tập giải thích ngay
            </Link>
            <Link
              href="/exam"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-500/40 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-indigo-500/60"
            >
              <Clock className="h-4 w-4" />
              Thi thử tính giờ (40 câu)
            </Link>
            <Link
              href="/theory"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900/40 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-slate-900/60"
            >
              <BookOpen className="h-4 w-4" />
              Ôn tập Lý thuyết 6 chương
            </Link>
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300">
          Không kết nối được tới API Backend ({error}). Hãy đảm bảo server backend đang chạy.
        </div>
      )}

      {stats?.requiresAuth && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
          <p className="text-sm text-indigo-900 dark:text-indigo-200">
            Bạn đang xem ở chế độ khách (chỉ xem được <strong>Lý thuyết</strong>). Đăng nhập để mở khóa toàn bộ{" "}
            <strong>{stats.totalQuestions} câu hỏi trắc nghiệm</strong>, thi thử và lưu kho câu sai!
          </p>
          <button
            type="button"
            onClick={() => openAuthModal("login")}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            Đăng nhập ngay
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Ngân hàng câu hỏi</span>
            <Target className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {loading ? "—" : stats?.totalQuestions ?? 604}
          </div>
          <p className="mt-1 text-xs text-slate-500">Đã lọc trùng từ 16 bộ đề</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Bài thi đã hoàn thành</span>
            <Trophy className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {loading ? "—" : stats?.examsTaken ?? 0}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Đạt ≥65%: {stats?.passedExams ?? 0} · TB: {stats?.avgScore ?? 0}%
          </p>
        </div>

        <Link
          href="/mistakes"
          className="group rounded-2xl border border-rose-200 bg-rose-50/50 p-5 transition hover:border-rose-300 dark:border-rose-900/50 dark:bg-rose-950/20"
        >
          <div className="flex items-center justify-between text-rose-700 dark:text-rose-300">
            <span className="text-xs font-semibold">Câu sai cần ôn lại</span>
            <RotateCcw className="h-4 w-4" />
          </div>
          <div className="mt-2 text-2xl font-bold text-rose-700 dark:text-rose-300">
            {loading ? "—" : stats?.learningMistakes ?? 0}
          </div>
          <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-rose-600 group-hover:underline dark:text-rose-400">
            Ôn ngay để nhớ lâu <ArrowRight className="h-3 w-3" />
          </p>
        </Link>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Đã khắc phục / Đã lưu</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {loading ? "—" : stats?.masteredMistakes ?? 0}
          </div>
          <p className="mt-1 text-xs text-slate-500">Bookmark: {stats?.bookmarkedCount ?? 0} câu</p>
        </div>
      </section>

      {/* Chapter Breakdown & Recent Exams */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Phân bổ kiến thức theo 6 Chương</h2>
              <p className="text-xs text-slate-500">Bấm vào từng chương để luyện tập tập trung vào điểm yếu</p>
            </div>
            <Link href="/theory" className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
              Xem lý thuyết →
            </Link>
          </div>

          <div className="mt-5 space-y-3.5">
            {(stats?.chapterStats || []).map((ch) => (
              <div
                key={ch.chapter}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      {CHAPTER_LABELS[ch.chapter] || ch.chapter}
                    </div>
                    <div className="text-xs text-slate-500">
                      {ch.bankTotal} câu trong ngân hàng ·{" "}
                      {ch.accuracy !== null ? `Độ chính xác khi thi: ${ch.accuracy}% (${ch.correct}/${ch.answered})` : "Chưa có dữ liệu thi"}
                    </div>
                  </div>
                  <Link
                    href={`/practice?chapter=${encodeURIComponent(ch.chapter)}`}
                    className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-indigo-600 ring-1 ring-slate-200 hover:bg-indigo-50 dark:bg-slate-900 dark:text-indigo-400 dark:ring-slate-700"
                  >
                    Luyện chương này
                  </Link>
                </div>
                {ch.accuracy !== null && (
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className={`h-full rounded-full ${
                        ch.accuracy >= 65 ? "bg-emerald-500" : "bg-amber-500"
                      }`}
                      style={{ width: `${ch.accuracy}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Lịch sử thi gần đây</h2>
            <Link href="/history" className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
              Tất cả
            </Link>
          </div>

          {!stats?.recentExams?.length ? (
            <div className="mt-6 rounded-xl border border-dashed border-slate-200 p-6 text-center dark:border-slate-700">
              <p className="text-sm text-slate-500">Bạn chưa nộp bài thi thử nào.</p>
              <Link
                href="/exam"
                className="mt-3 inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Bắt đầu đề thi đầu tiên
              </Link>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {stats.recentExams.map((ex) => (
                <Link
                  key={ex._id}
                  href={`/exam/${ex._id}`}
                  className="block rounded-xl border border-slate-100 p-3 transition hover:border-indigo-300 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-slate-900 dark:text-white">{ex.title}</span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        ex.passed
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                          : "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                      }`}
                    >
                      {ex.passed ? "ĐẠT" : "CHƯA ĐẠT"}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                    <span>
                      Điểm: <strong className="text-slate-800 dark:text-slate-200">{ex.score}/{ex.total}</strong> ({ex.percentage}%)
                    </span>
                    <span>{ex.submittedAt ? new Date(ex.submittedAt).toLocaleDateString("vi-VN") : ""}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
