"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, XCircle } from "lucide-react";
import { apiFetch, getAuthToken } from "@/lib/api";
import { ExamSession } from "@/types/istqb";
import { AuthGate } from "@/components/AuthGate";

export default function HistoryPage() {
  const [sessions, setSessions] = useState<ExamSession[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = () => {
      if (!getAuthToken()) return;
      setLoading(true);
      apiFetch<{ sessions: ExamSession[] }>("/api/exams/history")
        .then((res) => setSessions(res.sessions))
        .finally(() => setLoading(false));
    };
    load();
    window.addEventListener("istqb-auth-changed", load);
    return () => window.removeEventListener("istqb-auth-changed", load);
  }, []);

  return (
    <AuthGate title="Đăng nhập để xem Lịch sử làm bài">
      <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Lịch Sử Làm Đề Thi Thử</h1>
          <p className="mt-1 text-sm text-slate-500">
            Xem lại chi tiết từng bài thi đã làm, điểm từng chương và giải thích đáp án.
          </p>
        </div>
        <Link
          href="/exam"
          className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          Làm đề mới
        </Link>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          Đang tải lịch sử thi...
        </div>
      ) : sessions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
          Bạn chưa có bài thi nào. Hãy bắt đầu một đề thi thử để theo dõi tiến bộ của mình!
        </div>
      ) : (
        <div className="space-y-3">
          {sessions.map((s) => (
            <Link
              key={s._id}
              href={`/exam/${s._id}`}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-3">
                {s.status === "in_progress" ? (
                  <Clock className="h-6 w-6 text-amber-500" />
                ) : s.passed ? (
                  <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                ) : (
                  <XCircle className="h-6 w-6 text-rose-600" />
                )}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{s.title}</h3>
                  <p className="text-xs text-slate-500">
                    Bắt đầu: {new Date(s.startedAt).toLocaleString("vi-VN")} · {s.total} câu · {s.durationMinutes} phút
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {s.status === "submitted" ? (
                  <div className="text-right">
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {s.score}/{s.total} ({s.percentage}%)
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        s.passed ? "text-emerald-600" : "text-rose-600"
                      }`}
                    >
                      {s.passed ? "ĐẠT" : "CHƯA ĐẠT"}
                    </div>
                  </div>
                ) : (
                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                    Đang làm dở
                  </span>
                )}
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
    </AuthGate>
  );
}
