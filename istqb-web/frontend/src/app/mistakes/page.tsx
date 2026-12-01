"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Play,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { apiFetch, getAuthToken } from "@/lib/api";
import { MistakeItem } from "@/types/istqb";
import { QuestionCard } from "@/components/QuestionCard";
import { TheoryDrawer } from "@/components/TheoryDrawer";
import { AuthGate } from "@/components/AuthGate";
import { TheoryHighlightContext } from "@/lib/theoryMatch";

export default function MistakesPage() {
  const [tab, setTab] = useState<"learning" | "bookmarked" | "mastered">("learning");
  const [items, setItems] = useState<MistakeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [drillMode, setDrillMode] = useState(false);
  const [idx, setIdx] = useState(0);
  const [selectedMap, setSelectedMap] = useState<Record<string, string[]>>({});
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [theoryLo, setTheoryLo] = useState<string | null>(null);
  const [theoryCtx, setTheoryCtx] = useState<TheoryHighlightContext | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("istqb_mistakes_state");
      if (raw) {
        const s = JSON.parse(raw);
        if (s.tab) setTab(s.tab);
        if (typeof s.drillMode === "boolean") setDrillMode(s.drillMode);
        if (typeof s.idx === "number") setIdx(s.idx);
        if (s.selectedMap) setSelectedMap(s.selectedMap);
        if (s.revealedMap) setRevealedMap(s.revealedMap);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "istqb_mistakes_state",
        JSON.stringify({ tab, drillMode, idx, selectedMap, revealedMap })
      );
    } catch {
      // ignore
    }
  }, [tab, drillMode, idx, selectedMap, revealedMap]);

  const loadItems = useCallback(() => {
    if (!getAuthToken()) return;
    setLoading(true);
    const params = new URLSearchParams();
    if (tab === "bookmarked") params.set("bookmarked", "true");
    else params.set("status", tab);

    apiFetch<{ total: number; items: MistakeItem[] }>(`/api/mistakes?${params.toString()}`)
      .then((res) => {
        setItems(res.items);
        setIdx((cur) => Math.min(Math.max(cur, 0), Math.max(res.items.length - 1, 0)));
      })
      .finally(() => setLoading(false));
  }, [tab]);

  useEffect(() => {
    loadItems();
    window.addEventListener("istqb-auth-changed", loadItems);
    return () => window.removeEventListener("istqb-auth-changed", loadItems);
  }, [loadItems]);

  const currentItem = items[idx];

  const handleDrillSelect = (qId: string, picked: string[]) => {
    if (revealedMap[qId]) return;
    setSelectedMap((prev) => ({ ...prev, [qId]: picked }));
  };

  const handleRevealDrillAnswer = async (item: MistakeItem) => {
    const q = item.questionData;
    const picked = selectedMap[q.id] || [];
    if (revealedMap[q.id] || picked.length === 0) return;

    setRevealedMap((prev) => ({ ...prev, [q.id]: true }));
    await apiFetch("/api/practice/answer", {
      method: "POST",
      body: JSON.stringify({ questionId: q.id, selected: picked }),
    }).catch(() => {});
  };

  const handleMarkStatus = async (qId: string, status: "learning" | "mastered") => {
    await apiFetch(`/api/mistakes/${encodeURIComponent(qId)}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    loadItems();
  };

  const handleToggleBookmark = async (item: MistakeItem) => {
    await apiFetch(`/api/mistakes/${encodeURIComponent(item.questionId)}`, {
      method: "PATCH",
      body: JSON.stringify({ bookmarked: !item.bookmarked }),
    });
    loadItems();
  };

  const handleSaveNote = async (qId: string, note: string) => {
    await apiFetch(`/api/mistakes/${encodeURIComponent(qId)}`, {
      method: "PATCH",
      body: JSON.stringify({ note }),
    });
    setItems((prev) => prev.map((it) => (it.questionId === qId ? { ...it, note } : it)));
  };

  return (
    <AuthGate title="Đăng nhập để xem Kho câu sai">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Kho Câu Sai & Ôn Tập Thông Minh</h1>
            <p className="mt-1 text-sm text-slate-500">
              Mọi câu bạn chọn sai được lưu tự động tại đây. Trả lời đúng <strong>2 lần liên tiếp</strong> khi ôn lại sẽ tự động chuyển sang <em>Đã thuộc</em>.
            </p>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setDrillMode((d) => !d);
                setIdx(0);
                setSelectedMap({});
                setRevealedMap({});
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Play className="h-4 w-4" />
              {drillMode ? "Quay lại danh sách" : `Ôn lại ngay (${items.length} câu)`}
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setTab("learning");
              setDrillMode(false);
              setIdx(0);
              setSelectedMap({});
              setRevealedMap({});
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold ${
              tab === "learning"
                ? "bg-rose-600 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700"
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" /> Câu sai đang ôn
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("bookmarked");
              setDrillMode(false);
              setIdx(0);
              setSelectedMap({});
              setRevealedMap({});
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold ${
              tab === "bookmarked"
                ? "bg-indigo-600 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" /> Đã đánh dấu (Bookmark)
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("mastered");
              setDrillMode(false);
              setIdx(0);
              setSelectedMap({});
              setRevealedMap({});
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold ${
              tab === "mastered"
                ? "bg-emerald-600 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700"
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" /> Đã thuộc (Mastered)
          </button>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
            Đang tải danh sách câu hỏi...
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
            Chưa có câu hỏi nào trong mục này. Khi bạn làm sai trong chế độ Luyện tập hoặc Thi thử, câu hỏi sẽ tự động xuất hiện tại đây!
          </div>
        ) : drillMode && currentItem ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-900 dark:bg-amber-500/15 dark:text-amber-300">
              <span>
                Đã từng sai <strong>{currentItem.wrongCount}</strong> lần · Chuỗi đúng hiện tại:{" "}
                <strong>{currentItem.correctStreak}/2</strong>
              </span>
              <button
                type="button"
                onClick={() => handleMarkStatus(currentItem.questionId, "mastered")}
                className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
              >
                Đánh dấu Đã thuộc ✓
              </button>
            </div>

            <QuestionCard
              key={currentItem.questionId}
              question={currentItem.questionData}
              indexLabel={`Ôn tập ${idx + 1} / ${items.length}`}
              selected={selectedMap[currentItem.questionId] || []}
              onChangeSelected={(picked) => handleDrillSelect(currentItem.questionId, picked)}
              revealResult={Boolean(revealedMap[currentItem.questionId])}
              onRevealAnswer={() => handleRevealDrillAnswer(currentItem)}
              bookmarked={currentItem.bookmarked}
              onToggleBookmark={() => handleToggleBookmark(currentItem)}
              note={currentItem.note}
              onSaveNote={(n) => handleSaveNote(currentItem.questionId, n)}
              onOpenTheory={(lo, ctx) => {
                setTheoryLo(lo);
                setTheoryCtx(ctx || null);
              }}
              disabled={Boolean(revealedMap[currentItem.questionId])}
            />

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setIdx((i) => Math.max(0, i - 1))}
                disabled={idx === 0}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900"
              >
                <ChevronLeft className="h-4 w-4" /> Câu trước
              </button>
              <button
                type="button"
                onClick={() => setIdx((i) => Math.min(items.length - 1, i + 1))}
                disabled={idx >= items.length - 1}
                className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
              >
                Câu tiếp <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((it, i) => (
              <div
                key={it._id}
                className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold dark:bg-slate-800">
                      {it.chapter || "ISTQB"}
                    </span>
                    {it.learningObjective && (
                      <span className="rounded bg-indigo-50 px-2 py-0.5 font-mono text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                        {it.learningObjective}
                      </span>
                    )}
                    <span className="font-semibold text-rose-600">Sai {it.wrongCount} lần</span>
                    <span className="text-slate-400">· Chuỗi đúng {it.correctStreak}/2</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIdx(i);
                        setDrillMode(true);
                      }}
                      className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-600 hover:text-white dark:bg-indigo-500/15 dark:text-indigo-300"
                    >
                      Làm lại
                    </button>
                    {tab !== "mastered" ? (
                      <button
                        type="button"
                        onClick={() => handleMarkStatus(it.questionId, "mastered")}
                        className="rounded-lg border border-emerald-200 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 dark:border-emerald-900 dark:text-emerald-400"
                      >
                        Đã thuộc
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleMarkStatus(it.questionId, "learning")}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                      >
                        <Trash2 className="h-3 w-3" /> Ôn lại
                      </button>
                    )}
                  </div>
                </div>

                <p className="mt-2 line-clamp-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                  {it.questionData.question}
                </p>
                {it.note && (
                  <p className="mt-1.5 rounded-lg bg-amber-50 px-2.5 py-1 text-xs text-amber-900 dark:bg-amber-500/15 dark:text-amber-300">
                    Ghi chú: {it.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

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
