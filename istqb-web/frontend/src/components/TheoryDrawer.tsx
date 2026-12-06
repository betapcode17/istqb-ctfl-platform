"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, X, ArrowRight, ArrowLeft, CheckCircle2, GitBranch, Highlighter, Languages } from "lucide-react";
import Link from "next/link";
import { apiFetch, getAuthToken } from "@/lib/api";
import { TheoryChapter, TheoryLoItem, TheorySection } from "@/types/istqb";
import { highlightTheoryTerms } from "@/lib/highlight";
import {
  fetchAllTheoryChapters,
  getCachedTheoryChapters,
  resolveQuestionTheory,
  TheoryHighlightContext,
} from "@/lib/theoryMatch";

interface TheoryDrawerProps {
  lo: string | null;
  onClose: () => void;
  activePracticeLo?: string;
  onSwitchPracticeLo?: (loCode: string) => void;
  highlightContext?: TheoryHighlightContext | null;
}

interface NavLo extends TheoryLoItem {
  chapter: string;
}

interface TheoryLoResp {
  chapter: string;
  title_vi: string;
  title_en: string;
  section?: TheorySection;
  currentLo?: NavLo | null;
  prevLo?: NavLo | null;
  nextLo?: NavLo | null;
}

export function TheoryDrawer({
  lo,
  onClose,
  activePracticeLo,
  onSwitchPracticeLo,
  highlightContext,
}: TheoryDrawerProps) {
  const [activeLo, setActiveLo] = useState<string | null>(lo);
  const [data, setData] = useState<TheoryLoResp | null>(null);
  const [allChapters, setAllChapters] = useState<TheoryChapter[] | null>(() =>
    getCachedTheoryChapters()
  );
  const [completed, setCompleted] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lang, setLang] = useState<"bilingual" | "vi" | "en">("bilingual");
  const firstHighlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveLo(lo);
  }, [lo]);

  useEffect(() => {
    if (!highlightContext || allChapters) return;
    fetchAllTheoryChapters().then(setAllChapters).catch(() => {});
  }, [highlightContext, allChapters]);

  useEffect(() => {
    if (!lo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lo, onClose]);

  useEffect(() => {
    if (!activeLo) return;
    let active = true;
    setLoading(true);
    setError(null);
    apiFetch<TheoryLoResp>(`/api/theory/by-lo/${encodeURIComponent(activeLo)}`)
      .then((res) => {
        if (active) setData(res);
      })
      .catch((e: Error) => {
        if (active) setError(e.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    if (getAuthToken()) {
      apiFetch<{ completedTheory: string[] }>("/api/theory/progress")
        .then((p) => {
          if (active) setCompleted(p.completedTheory || []);
        })
        .catch(() => {});
    }

    return () => {
      active = false;
    };
  }, [activeLo]);

  const highlightMatch = useMemo(() => {
    if (!highlightContext || !allChapters || !activeLo) return null;
    if (activeLo !== lo && highlightContext.learningObjective !== activeLo) return null;
    return resolveQuestionTheory(highlightContext, allChapters, activeLo);
  }, [highlightContext, allChapters, activeLo, lo]);

  const matchedBlockSet = useMemo(
    () => new Set(highlightMatch?.matchedBlockIndexes || []),
    [highlightMatch]
  );
  const matchedItemSet = useMemo(
    () => new Set(highlightMatch?.matchedItemKeys || []),
    [highlightMatch]
  );
  const highlightTerms = highlightMatch?.highlightTerms || [];

  useEffect(() => {
    if (!lo || !data || !highlightMatch || matchedBlockSet.size === 0) return;
    const t = setTimeout(() => {
      firstHighlightRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 150);
    return () => clearTimeout(t);
  }, [lo, data, highlightMatch, matchedBlockSet.size]);

  if (!lo || !activeLo) return null;

  const isDone = completed.includes(activeLo);

  const handleCompleteAndNext = async () => {
    if (!isDone) {
      const ids = [activeLo];
      if (data?.section) {
        const othersDone = data.section.learning_objectives
          .filter((x) => x !== activeLo)
          .every((x) => completed.includes(x));
        if (othersDone) ids.push(data.section.section);
      }
      setCompleted((prev) => [...new Set([...prev, ...ids])]);
      if (getAuthToken()) {
        await apiFetch("/api/theory/progress", {
          method: "POST",
          body: JSON.stringify({ itemIds: ids, completed: true }),
        }).catch(() => {});
      }
    }
    if (data?.nextLo) {
      setActiveLo(data.nextLo.code);
      if (activePracticeLo && onSwitchPracticeLo) {
        onSwitchPracticeLo(data.nextLo.code);
      }
    }
  };

  const handlePrev = () => {
    if (!data?.prevLo) return;
    setActiveLo(data.prevLo.code);
    if (activePracticeLo && onSwitchPracticeLo) {
      onSwitchPracticeLo(data.prevLo.code);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">
              Lý thuyết nhanh ·{" "}
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{activeLo}</span>
            </h3>
            {isDone && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                <CheckCircle2 className="h-3 w-3" /> Đã xong
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center rounded-lg border border-slate-200 p-0.5 text-[11px] font-semibold dark:border-slate-700">
              {(["bilingual", "vi", "en"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setLang(m)}
                  className={`rounded-md px-2 py-1 ${
                    lang === m
                      ? "bg-indigo-600 text-white"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  {m === "bilingual" ? "Song ngữ" : m === "vi" ? "VI" : "EN"}
                </button>
              ))}
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Đóng"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {loading && <p className="text-sm text-slate-500">Đang tải nội dung lý thuyết...</p>}
          {error && <p className="text-sm text-rose-600">{error}</p>}
          {data && (
            <div className="space-y-4">
              <div>
                <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                  {data.title_vi}
                </span>
                <p className="mt-1 text-xs text-slate-500">{data.title_en}</p>
                {data.currentLo && (
                  <div className="mt-2 rounded-lg border border-indigo-100 bg-indigo-50/50 px-3 py-2 text-xs dark:border-indigo-900/50 dark:bg-indigo-950/30">
                    <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
                      {data.currentLo.code} ({data.currentLo.k_level}):
                    </span>{" "}
                    <span className="font-medium text-slate-800 dark:text-slate-200">{data.currentLo.vi}</span>
                  </div>
                )}
              </div>

              {highlightMatch && matchedItemSet.size > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300 bg-yellow-50 px-3.5 py-2.5 text-xs dark:border-amber-700/70 dark:bg-yellow-950/30">
                  <div className="flex items-center gap-2 font-semibold text-amber-900 dark:text-amber-200">
                    <Highlighter className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                    <span>
                      Đang bôi vàng {matchedItemSet.size} đoạn kiến thức liên quan tới câu hỏi hiện tại
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      firstHighlightRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
                    }
                    className="rounded-lg bg-amber-400/90 px-2.5 py-1 text-[11px] font-bold text-slate-950 hover:bg-amber-400"
                  >
                    Cuộn tới đoạn bôi vàng ↓
                  </button>
                </div>
              )}

              {data.section && (
                <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white">
                      {data.section.title_vi || `${data.section.section}. ${data.section.title}`}
                    </h4>
                    {data.section.title_en && (
                      <p className="text-xs text-slate-500">{data.section.title_en}</p>
                    )}
                  </div>

                  {data.section.blocks && data.section.blocks.length > 0 ? (
                    <div className="space-y-4">
                      {data.section.blocks.map((blk, bIdx) => {
                        const isBlockMatched = matchedBlockSet.has(bIdx);
                        const isParaMatched = !Array.isArray(blk.en) && matchedItemSet.has(`${bIdx}:0`);
                        const isFirstMatchedBlock =
                          isBlockMatched &&
                          highlightMatch?.matchedBlockIndexes[0] === bIdx;

                        return (
                          <div
                            key={bIdx}
                            ref={isFirstMatchedBlock ? firstHighlightRef : undefined}
                            className={`rounded-lg border p-3.5 transition ${
                              isBlockMatched
                                ? "border-amber-400 bg-amber-50/30 ring-2 ring-amber-300/60 dark:border-amber-600 dark:bg-amber-950/20"
                                : "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
                            }`}
                          >
                            {(blk.heading_vi || blk.heading_en) && (
                              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-1.5 dark:border-slate-800">
                                <div>
                                  {lang !== "en" && blk.heading_vi && (
                                    <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                                      {blk.heading_vi}
                                    </div>
                                  )}
                                  {lang !== "vi" && blk.heading_en && (
                                    <div className="text-[11px] font-medium text-slate-500">
                                      {blk.heading_en}
                                    </div>
                                  )}
                                </div>
                                {isBlockMatched && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-yellow-200 px-2 py-0.5 text-[10px] font-bold text-slate-900 dark:bg-yellow-500/30 dark:text-yellow-200">
                                    <Highlighter className="h-3 w-3" /> Trọng tâm câu hỏi
                                  </span>
                                )}
                              </div>
                            )}

                            <div
                              className={`grid gap-3 ${
                                lang === "bilingual" ? "sm:grid-cols-2" : "grid-cols-1"
                              }`}
                            >
                              {lang !== "vi" && (
                                <div className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                                  <div className="mb-1 inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                                    <Languages className="h-3 w-3" /> English (Syllabus v4.0.1)
                                  </div>
                                  {Array.isArray(blk.en) ? (
                                    <ul className="space-y-1.5">
                                      {blk.en.map((item, k) => {
                                        const isItemMatched = matchedItemSet.has(`${bIdx}:${k}`);
                                        return (
                                          <li
                                            key={k}
                                            className={`flex gap-1.5 ${
                                              isItemMatched
                                                ? "rounded-lg border-l-4 border-amber-400 bg-yellow-100/90 p-2 text-slate-950 dark:border-amber-500 dark:bg-yellow-500/20 dark:text-yellow-50"
                                                : ""
                                            }`}
                                          >
                                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                                            <span>
                                              {isItemMatched
                                                ? highlightTheoryTerms(item, highlightTerms)
                                                : item}
                                            </span>
                                          </li>
                                        );
                                      })}
                                    </ul>
                                  ) : (
                                    <p
                                      className={
                                        isParaMatched
                                          ? "rounded-lg border-l-4 border-amber-400 bg-yellow-100/90 p-2 text-slate-950 dark:border-amber-500 dark:bg-yellow-500/20 dark:text-yellow-50"
                                          : ""
                                      }
                                    >
                                      {isParaMatched && typeof blk.en === "string"
                                        ? highlightTheoryTerms(blk.en, highlightTerms)
                                        : blk.en}
                                    </p>
                                  )}
                                </div>
                              )}

                              {lang !== "en" && (
                                <div className="text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                                  <div className="mb-1 text-[10px] font-bold tracking-wider text-indigo-500 uppercase">
                                    Tiếng Việt
                                  </div>
                                  {Array.isArray(blk.vi) ? (
                                    <ul className="space-y-1.5">
                                      {blk.vi.map((item, k) => {
                                        const isItemMatched = matchedItemSet.has(`${bIdx}:${k}`);
                                        return (
                                          <li
                                            key={k}
                                            className={`flex gap-1.5 ${
                                              isItemMatched
                                                ? "rounded-lg border-l-4 border-amber-400 bg-yellow-100/90 p-2 text-slate-950 dark:border-amber-500 dark:bg-yellow-500/20 dark:text-yellow-50"
                                                : ""
                                            }`}
                                          >
                                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-indigo-500" />
                                            <span>
                                              {isItemMatched
                                                ? highlightTheoryTerms(item, highlightTerms)
                                                : item}
                                            </span>
                                          </li>
                                        );
                                      })}
                                    </ul>
                                  ) : (
                                    <p
                                      className={
                                        isParaMatched
                                          ? "rounded-lg border-l-4 border-amber-400 bg-yellow-100/90 p-2 text-slate-950 dark:border-amber-500 dark:bg-yellow-500/20 dark:text-yellow-50"
                                          : ""
                                      }
                                    >
                                      {isParaMatched && typeof blk.vi === "string"
                                        ? highlightTheoryTerms(blk.vi, highlightTerms)
                                        : blk.vi}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {data.section.key_points.map((pt, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                          <span>{highlightTheoryTerms(pt, highlightTerms)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={`/theory?chapter=${encodeURIComponent(data.chapter)}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Mở toàn bộ trang Ôn tập Lý thuyết {data.chapter}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/mindmap?chapter=${encodeURIComponent(data.chapter)}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                >
                  <GitBranch className="h-4 w-4" /> Sơ đồ tư duy {data.chapter}
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Footer with Previous / Switch Practice / Complete & Next LO */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            disabled={!data?.prevLo}
            onClick={handlePrev}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {data?.prevLo ? data.prevLo.code : "Trước"}
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {onSwitchPracticeLo && (
              <button
                type="button"
                onClick={() => {
                  if (activePracticeLo !== activeLo) {
                    onSwitchPracticeLo(activeLo);
                  }
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300"
              >
                {activePracticeLo === activeLo
                  ? `Làm câu hỏi ${activeLo}`
                  : `Chuyển câu hỏi sang ${activeLo}`}
              </button>
            )}

            <button
              type="button"
              onClick={handleCompleteAndNext}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {data?.nextLo
                ? `Hoàn thành & Sang ${data.nextLo.code} →`
                : isDone
                ? "Đã hoàn thành hết!"
                : "Đánh dấu hoàn thành ✓"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
