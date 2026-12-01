"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Send,
  XCircle,
} from "lucide-react";
import { apiFetch, getAuthToken } from "@/lib/api";
import { ExamSession, QuestionItem } from "@/types/istqb";
import { QuestionCard } from "@/components/QuestionCard";
import { TheoryDrawer } from "@/components/TheoryDrawer";
import { AuthGate } from "@/components/AuthGate";
import { TheoryHighlightContext } from "@/lib/theoryMatch";

export default function ExamRunnerPage() {
  const params = useParams();
  const sessionId = String(params.sessionId);

  const [session, setSession] = useState<ExamSession | null>(null);
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [flagged, setFlagged] = useState<Set<string>>(new Set());
  const [idx, setIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(3600);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<"all" | "wrong" | "flagged">("all");
  const [theoryLo, setTheoryLo] = useState<string | null>(null);
  const [theoryCtx, setTheoryCtx] = useState<TheoryHighlightContext | null>(null);
  const submittedRef = useRef(false);

  useEffect(() => {
    if (!getAuthToken()) {
      setLoading(false);
      return;
    }
    apiFetch<{ session: ExamSession; questions: QuestionItem[] }>(`/api/exams/${sessionId}`)
      .then((res) => {
        setSession(res.session);
        setQuestions(res.questions);
        const initAns: Record<string, string[]> = {};
        for (const a of res.session.answers || []) {
          initAns[a.questionId] = a.selected || [];
        }
        setAnswers(initAns);
        setFlagged(new Set(res.session.flagged || []));

        if (res.session.status === "in_progress") {
          const startedMs = new Date(res.session.startedAt).getTime();
          const endMs = startedMs + res.session.durationMinutes * 60 * 1000;
          const rem = Math.max(0, Math.floor((endMs - Date.now()) / 1000));
          setSecondsLeft(rem);
        } else {
          submittedRef.current = true;
        }
        try {
          const savedIdx = localStorage.getItem(`istqb_exam_idx_${sessionId}`);
          if (savedIdx !== null) {
            const parsed = parseInt(savedIdx, 10);
            if (!Number.isNaN(parsed) && parsed >= 0 && parsed < res.questions.length) {
              setIdx(parsed);
            }
          }
        } catch {
          // ignore
        }
      })
      .finally(() => setLoading(false));
  }, [sessionId]);

  useEffect(() => {
    if (questions.length === 0) return;
    try {
      localStorage.setItem(`istqb_exam_idx_${sessionId}`, String(idx));
    } catch {
      // ignore
    }
  }, [idx, questions.length, sessionId]);

  const handleSubmit = useCallback(async () => {
    if (submittedRef.current || submitting) return;
    submittedRef.current = true;
    setSubmitting(true);
    try {
      const payload = {
        answers: Object.entries(answers).map(([questionId, selected]) => ({ questionId, selected })),
        flagged: Array.from(flagged),
      };
      const res = await apiFetch<{ session: ExamSession; questions: QuestionItem[] }>(
        `/api/exams/${sessionId}/submit`,
        {
          method: "POST",
          body: JSON.stringify(payload),
        }
      );
      setSession(res.session);
      setQuestions(res.questions);
      setIdx(0);
    } catch (err: unknown) {
      submittedRef.current = false;
      alert(err instanceof Error ? err.message : "Lỗi khi nộp bài");
    } finally {
      setSubmitting(false);
    }
  }, [answers, flagged, sessionId, submitting]);

  // Countdown timer
  useEffect(() => {
    if (!session || session.status !== "in_progress") return;
    const t = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [session, handleSubmit]);

  const syncProgress = useCallback(
    (nextAns: Record<string, string[]>, nextFlag: Set<string>) => {
      if (!session || session.status !== "in_progress") return;
      apiFetch(`/api/exams/${sessionId}/progress`, {
        method: "PATCH",
        body: JSON.stringify({
          answers: Object.entries(nextAns).map(([questionId, selected]) => ({ questionId, selected })),
          flagged: Array.from(nextFlag),
        }),
      }).catch(() => {});
    },
    [session, sessionId]
  );

  const onSelectOption = (qId: string, next: string[]) => {
    const updated = { ...answers, [qId]: next };
    setAnswers(updated);
    syncProgress(updated, flagged);
  };

  const onToggleFlag = (qId: string) => {
    const next = new Set(flagged);
    if (next.has(qId)) next.delete(qId);
    else next.add(qId);
    setFlagged(next);
    syncProgress(answers, next);
  };

  if (loading) {
    return <div className="p-10 text-center text-sm text-slate-500">Đang tải phòng thi...</div>;
  }
  if (!session || questions.length === 0) {
    return <div className="p-10 text-center text-sm text-rose-600">Không tìm thấy bài thi.</div>;
  }

  const isSubmitted = session.status === "submitted";
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const answeredCount = questions.filter((q) => (answers[q.id]?.length || 0) > 0).length;

  const gradedMap = new Map((session.answers || []).map((a) => [a.questionId, a]));

  const visibleQuestions = isSubmitted
    ? questions.filter((q) => {
        if (reviewFilter === "wrong") return gradedMap.get(q.id)?.isCorrect === false;
        if (reviewFilter === "flagged") return flagged.has(q.id);
        return true;
      })
    : questions;

  const current = visibleQuestions[idx] || visibleQuestions[0];

  return (
    <AuthGate title="Đăng nhập để vào phòng thi">
      <div className="space-y-6">
      {/* Top sticky bar for active exam OR Result summary banner */}
      {!isSubmitted ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h1 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">{session.title}</h1>
            <p className="text-xs text-slate-500">
              Đã làm: <strong>{answeredCount}/{questions.length}</strong> · Cắm cờ: <strong>{flagged.size}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-sm font-bold ${
                secondsLeft < 600
                  ? "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                  : "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white"
              }`}
            >
              <Clock className="h-4 w-4" />
              {mins}:{secs}
            </div>

            <button
              type="button"
              disabled={submitting}
              onClick={() => {
                const unanswered = questions.length - answeredCount;
                const msg =
                  unanswered > 0
                    ? `Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn có chắc muốn nộp bài ngay?`
                    : "Xác nhận nộp bài và chấm điểm?";
                if (window.confirm(msg)) handleSubmit();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Đang chấm..." : "Nộp bài"}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div
            className={`rounded-3xl border p-6 ${
              session.passed
                ? "border-emerald-200 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/30"
                : "border-rose-200 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/30"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {session.passed ? (
                  <CheckCircle2 className="h-10 w-10 text-emerald-600" />
                ) : (
                  <XCircle className="h-10 w-10 text-rose-600" />
                )}
                <div>
                  <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                    {session.passed ? "CHÚC MỪNG — ĐẠT CHUẨN ISTQB!" : "CHƯA ĐẠT — HÃY ÔN LẠI CÁC CÂU SAI!"}
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {session.title} · Điểm số: <strong>{session.score}/{session.total}</strong> ({session.percentage}% · Ngưỡng đạt 65%)
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setReviewFilter("wrong");
                    setIdx(0);
                  }}
                  className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  Chỉ xem {session.total - session.score} câu làm sai
                </button>
                <Link
                  href="/mistakes"
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  Mở Kho câu sai
                </Link>
              </div>
            </div>

            {/* Chapter breakdown */}
            {session.chapterBreakdown && session.chapterBreakdown.length > 0 && (
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {session.chapterBreakdown.map((cb) => (
                  <div
                    key={cb.chapter}
                    className="rounded-xl border border-white/70 bg-white/80 p-3 dark:border-slate-800 dark:bg-slate-900/80"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span>{cb.chapter}</span>
                      <span className={cb.percentage >= 65 ? "text-emerald-600" : "text-rose-600"}>
                        {cb.correct}/{cb.total} ({cb.percentage}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                      <div
                        className={`h-full ${cb.percentage >= 65 ? "bg-emerald-500" : "bg-rose-500"}`}
                        style={{ width: `${cb.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {(["all", "wrong", "flagged"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setReviewFilter(f);
                  setIdx(0);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  reviewFilter === f
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700"
                }`}
              >
                {f === "all" ? `Tất cả (${questions.length})` : f === "wrong" ? `Câu sai (${session.total - session.score})` : `Đã cắm cờ (${flagged.size})`}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Grid: Question on left, Question Navigator on right */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          {current ? (
            <>
              <QuestionCard
                question={current}
                indexLabel={`Câu ${idx + 1} / ${visibleQuestions.length}`}
                selected={answers[current.id] || []}
                onChangeSelected={(next) => onSelectOption(current.id, next)}
                revealResult={isSubmitted}
                flagged={flagged.has(current.id)}
                onToggleFlag={!isSubmitted ? () => onToggleFlag(current.id) : undefined}
                onOpenTheory={
                  isSubmitted
                    ? (lo, ctx) => {
                        setTheoryLo(lo);
                        setTheoryCtx(ctx || null);
                      }
                    : undefined
                }
                disabled={isSubmitted}
              />

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setIdx((i) => Math.max(0, i - 1))}
                  disabled={idx === 0}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <ChevronLeft className="h-4 w-4" /> Câu trước
                </button>
                <button
                  type="button"
                  onClick={() => setIdx((i) => Math.min(visibleQuestions.length - 1, i + 1))}
                  disabled={idx >= visibleQuestions.length - 1}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-40"
                >
                  Câu tiếp <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              Không có câu hỏi nào trong bộ lọc này.
            </div>
          )}
        </div>

        {/* Question Navigator Drawer */}
        <aside className="lg:col-span-4">
          <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-xs font-bold tracking-wide text-slate-500 uppercase">Bảng điều hướng câu hỏi</h3>
            <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-5">
              {visibleQuestions.map((q, qIdx) => {
                const isCur = qIdx === idx;
                const isDone = (answers[q.id]?.length || 0) > 0;
                const isFlg = flagged.has(q.id);
                const g = gradedMap.get(q.id);

                let btnCls = "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300";
                if (isSubmitted) {
                  btnCls = g?.isCorrect
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                    : "border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300";
                } else if (isDone) {
                  btnCls = "border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300";
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setIdx(qIdx)}
                    className={`relative flex h-10 items-center justify-center rounded-lg border text-xs font-bold transition ${btnCls} ${
                      isCur ? "ring-2 ring-indigo-600 ring-offset-1 dark:ring-offset-slate-900" : ""
                    }`}
                  >
                    {qIdx + 1}
                    {isFlg && (
                      <Flag className="absolute -top-1 -right-1 h-3 w-3 fill-amber-400 text-amber-500" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-3 text-[11px] text-slate-500 dark:border-slate-800">
              {!isSubmitted ? (
                <>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded bg-indigo-500" /> Đã chọn
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded bg-slate-200 dark:bg-slate-700" /> Chưa làm
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Flag className="h-3 w-3 fill-amber-400 text-amber-500" /> Cắm cờ
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1 text-emerald-600">
                    <CheckCircle2 className="h-3 w-3" /> Đúng
                  </span>
                  <span className="inline-flex items-center gap-1 text-rose-600">
                    <AlertTriangle className="h-3 w-3" /> Sai (đã lưu Kho câu sai)
                  </span>
                </>
              )}
            </div>
          </div>
        </aside>
      </div>

      <TheoryDrawer
        lo={theoryLo}
        onClose={() => {
          setTheoryLo(null);
          setTheoryCtx(null);
        }}
        highlightContext={theoryCtx}
      />
    </div>
    </AuthGate>
  );
}
