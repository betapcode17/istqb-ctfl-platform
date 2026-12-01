"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Clock, FileText, Play, Sparkles, Layers } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { AuthGate } from "@/components/AuthGate";

interface MetaResp {
  chapters: { chapter: string; count: number }[];
  exams: { source_exam: string; label: string; count: number }[];
}

export default function ExamSetupPage() {
  const router = useRouter();
  const [meta, setMeta] = useState<MetaResp | null>(null);
  const [duration, setDuration] = useState<number>(60);
  const [starting, setStarting] = useState<string | null>(null);
  const [selectedChapter, setSelectedChapter] = useState("Chapter 4");
  const [chapterCount, setChapterCount] = useState(20);

  useEffect(() => {
    apiFetch<MetaResp>("/api/questions/meta").then(setMeta).catch(() => {});
  }, []);

  const startExam = async (payload: {
    examSource: string;
    durationMinutes: number;
    chapter?: string;
    questionCount?: number;
  }) => {
    setStarting(payload.examSource);
    try {
      const res = await apiFetch<{ session: { _id: string } }>("/api/exams/start", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      router.push(`/exam/${res.session._id}`);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Không thể tạo đề thi");
      setStarting(null);
    }
  };

  return (
    <AuthGate title="Đăng nhập để tham gia Thi thử tính giờ">
      <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Chế độ Thi thử Tính giờ</h1>
        <p className="mt-1 text-sm text-slate-500">
          Mô phỏng áp lực phòng thi thật: ẩn đáp án khi làm bài, có đồng hồ đếm ngược, cắm cờ xem lại và chấm điểm phân tích 6 chương sau khi nộp.
        </p>
      </div>

      {/* Primary Mock Exam Card */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border-2 border-indigo-600 bg-white p-6 shadow-sm lg:col-span-2 dark:bg-slate-900">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" /> Khuyên dùng · Chuẩn cấu trúc ISTQB thật
          </span>
          <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
            Đề thi thử ngẫu nhiên 40 câu (Chuẩn tỷ trọng 6 Chương)
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Phân bổ tự động đúng chuẩn CTFL v4.0: Ch1 (8) · Ch2 (6) · Ch3 (4) · Ch4 (11) · Ch5 (9) · Ch6 (2). Điểm đạt: <strong>≥ 26/40 (65%)</strong>.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 p-1.5 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setDuration(60)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  duration === 60
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                60 phút (Chuẩn)
              </button>
              <button
                type="button"
                onClick={() => setDuration(75)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  duration === 75
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                75 phút (+25% Non-native)
              </button>
            </div>

            <button
              type="button"
              disabled={starting !== null}
              onClick={() => startExam({ examSource: "random_40", durationMinutes: duration })}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 disabled:opacity-50"
            >
              <Play className="h-4 w-4" />
              {starting === "random_40" ? "Đang tạo đề..." : "Bắt đầu thi ngay"}
            </button>
          </div>
        </div>

        {/* Custom Chapter Test Card */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <Layers className="h-5 w-5" />
            <h2 className="font-bold text-slate-900 dark:text-white">Kiểm tra theo Chương</h2>
          </div>
          <p className="mt-1 text-xs text-slate-500">Tập trung đánh giá độ vững của 1 chương cụ thể.</p>

          <div className="mt-4 space-y-3">
            <select
              value={selectedChapter}
              onChange={(e) => setSelectedChapter(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
            >
              {(meta?.chapters || []).map((c) => (
                <option key={c.chapter} value={c.chapter}>
                  {c.chapter} ({c.count} câu)
                </option>
              ))}
            </select>

            <div className="flex items-center gap-2">
              {[15, 20, 30].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setChapterCount(cnt)}
                  className={`flex-1 rounded-lg border py-1.5 text-xs font-semibold ${
                    chapterCount === cnt
                      ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
                      : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                  }`}
                >
                  {cnt} câu
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={starting !== null}
              onClick={() =>
                startExam({
                  examSource: "chapter_custom",
                  durationMinutes: Math.round(chapterCount * 1.5),
                  chapter: selectedChapter,
                  questionCount: chapterCount,
                })
              }
              className="w-full rounded-xl bg-slate-900 py-2.5 text-xs font-semibold text-white hover:bg-slate-700 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              {starting === "chapter_custom" ? "Đang tạo đề..." : `Thi ${chapterCount} câu (${Math.round(chapterCount * 1.5)} phút)`}
            </button>
          </div>
        </div>
      </div>

      {/* All 16 Source Exams */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Thi theo 16 bộ đề gốc có sẵn</h2>
          <span className="text-xs text-slate-500">Thời gian áp dụng: {duration} phút</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {(meta?.exams || []).map((ex) => (
            <div
              key={ex.source_exam}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                  <FileText className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase">{ex.source_exam.replaceAll("_", " ")}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">{ex.label}</h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5" /> {ex.count} câu · {duration} phút
                </p>
              </div>
              <button
                type="button"
                disabled={starting !== null}
                onClick={() => startExam({ examSource: ex.source_exam, durationMinutes: duration })}
                className="mt-4 w-full rounded-xl border border-indigo-200 bg-indigo-50/70 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-600 hover:text-white dark:border-indigo-900 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-600 dark:hover:text-white"
              >
                {starting === ex.source_exam ? "Đang vào thi..." : "Làm đề này"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
    </AuthGate>
  );
}
