"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Circle,
  GitBranch,
  Languages,
  ListChecks,
  Search,
  Tags,
} from "lucide-react";
import { apiFetch, getAuthToken } from "@/lib/api";
import { TheoryBlock, TheoryChapter } from "@/types/istqb";

type ViewLang = "bilingual" | "vi" | "en";

function TheoryContent() {
  const searchParams = useSearchParams();
  const [chapters, setChapters] = useState<TheoryChapter[]>([]);
  const [activeChapter, setActiveChapter] = useState<string>(searchParams.get("chapter") || "Chapter 1");
  const [viewLang, setViewLang] = useState<ViewLang>("bilingual");
  const [showKeywords, setShowKeywords] = useState(true);
  const [showLOs, setShowLOs] = useState(true);
  const [completed, setCompleted] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ chapters: TheoryChapter[] }>("/api/theory")
      .then((res) => {
        setChapters(res.chapters);
        if (!searchParams.get("chapter") && res.chapters.length > 0) {
          setActiveChapter(res.chapters[0].chapter);
        }
      })
      .finally(() => setLoading(false));
  }, [searchParams]);

  useEffect(() => {
    const loadProgress = () => {
      if (getAuthToken()) {
        apiFetch<{ completedTheory: string[] }>("/api/theory/progress")
          .then((res) => setCompleted(res.completedTheory || []))
          .catch(() => {});
      } else if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("istqb_theory_done");
          if (raw) setCompleted(JSON.parse(raw));
        } catch {
          // ignore
        }
      }
    };
    loadProgress();
    window.addEventListener("istqb-auth-changed", loadProgress);
    return () => window.removeEventListener("istqb-auth-changed", loadProgress);
  }, []);

  const toggleCompleted = async (itemId: string, forceState?: boolean) => {
    const isCurrentlyDone = completed.includes(itemId);
    const nextState = forceState !== undefined ? forceState : !isCurrentlyDone;
    if (nextState === isCurrentlyDone) return;

    const updated = nextState
      ? [...new Set([...completed, itemId])]
      : completed.filter((x) => x !== itemId);
    setCompleted(updated);

    if (getAuthToken()) {
      await apiFetch("/api/theory/progress", {
        method: "POST",
        body: JSON.stringify({ itemId, completed: nextState }),
      }).catch(() => {});
    } else if (typeof window !== "undefined") {
      localStorage.setItem("istqb_theory_done", JSON.stringify(updated));
    }
  };

  const handleCompleteSectionAndNext = async (
    secId: string,
    secLos: string[],
    nextChapterName?: string,
    nextSectionId?: string
  ) => {
    for (const id of [secId, ...secLos]) {
      await toggleCompleted(id, true);
    }
    if (nextSectionId) {
      const el = document.getElementById(`sec-${nextSectionId}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (nextChapterName) {
      setSearch("");
      setActiveChapter(nextChapterName);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const query = search.trim().toLowerCase();

  const blockMatchesQuery = (blk: TheoryBlock) => {
    const enStr = Array.isArray(blk.en) ? blk.en.join(" ") : blk.en;
    const viStr = Array.isArray(blk.vi) ? blk.vi.join(" ") : blk.vi;
    return (
      (blk.heading_en || "").toLowerCase().includes(query) ||
      (blk.heading_vi || "").toLowerCase().includes(query) ||
      enStr.toLowerCase().includes(query) ||
      viStr.toLowerCase().includes(query)
    );
  };

  const allSectionIds = chapters.flatMap((c) => c.sections.map((s) => s.section));
  const doneSectionsCount = allSectionIds.filter((id) => completed.includes(id)).length;

  const filteredChapters = query
    ? chapters
        .map((ch) => ({
          ...ch,
          keywords: (ch.keywords || []).filter(
            (kw) => kw.en.toLowerCase().includes(query) || kw.vi.toLowerCase().includes(query)
          ),
          learning_objectives_list: (ch.learning_objectives_list || []).filter(
            (lo) =>
              lo.code.toLowerCase().includes(query) ||
              lo.en.toLowerCase().includes(query) ||
              lo.vi.toLowerCase().includes(query)
          ),
          sections: ch.sections.filter(
            (sec) =>
              sec.title.toLowerCase().includes(query) ||
              (sec.title_en || "").toLowerCase().includes(query) ||
              (sec.title_vi || "").toLowerCase().includes(query) ||
              sec.learning_objectives.some((lo) => lo.toLowerCase().includes(query)) ||
              sec.key_points.some((kp) => kp.toLowerCase().includes(query)) ||
              (sec.blocks || []).some(blockMatchesQuery)
          ),
        }))
        .filter(
          (ch) =>
            ch.sections.length > 0 ||
            (ch.keywords && ch.keywords.length > 0) ||
            (ch.learning_objectives_list && ch.learning_objectives_list.length > 0)
        )
    : chapters.filter((ch) => ch.chapter === activeChapter);

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Lý Thuyết Chuẩn ISTQB CTFL v4.0.1 (Song Ngữ Anh – Việt)
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Hoàn thành từng mục để theo dõi tiến độ. Bấm mục tiếp theo để học liền mạch 6 chương.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-1 text-xs font-semibold shadow-2xs dark:border-slate-700 dark:bg-slate-900">
            <Languages className="mr-1.5 ml-2 h-3.5 w-3.5 text-indigo-600" />
            {(
              [
                ["bilingual", "Song ngữ Anh–Việt"],
                ["vi", "Chỉ Tiếng Việt"],
                ["en", "Chỉ English"],
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewLang(mode)}
                className={`rounded-lg px-3 py-1.5 transition ${
                  viewLang === mode
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm thuật ngữ, FL-4.2.2, BVA..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
        </div>
      </div>

      {/* Theory Completion Progress Bar */}
      {allSectionIds.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-700 dark:text-slate-300">
              Tiến độ hoàn thành Lý thuyết: {doneSectionsCount} / {allSectionIds.length} mục lớn
            </span>
            <span className="text-indigo-600 dark:text-indigo-400">
              {Math.round((doneSectionsCount / allSectionIds.length) * 100)}%
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{ width: `${Math.round((doneSectionsCount / allSectionIds.length) * 100)}%` }}
            />
          </div>
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          Đang tải toàn văn lý thuyết song ngữ...
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Chapter Sidebar */}
          <aside className="lg:col-span-3">
            <div className="sticky top-20 space-y-2 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
              {chapters.map((ch) => {
                const isAct = !query && activeChapter === ch.chapter;
                const chDone = ch.sections.filter((s) => completed.includes(s.section)).length;
                return (
                  <button
                    key={ch.chapter}
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setActiveChapter(ch.chapter);
                    }}
                    className={`w-full rounded-xl p-3 text-left transition ${
                      isAct
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className={`text-sm font-bold ${isAct ? "text-white" : "text-slate-900 dark:text-white"}`}>
                        {ch.title_vi}
                      </span>
                      <span className={`text-[10px] font-semibold ${isAct ? "text-indigo-100" : "text-emerald-600"}`}>
                        {chDone}/{ch.sections.length}
                      </span>
                    </div>
                    <div className={`text-[11px] ${isAct ? "text-indigo-100" : "text-slate-500"}`}>
                      {ch.title_en}
                    </div>
                  </button>
                );
              })}

              {/* Quick Formula Cheat Card */}
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-200">
                <div className="flex items-center gap-1.5 font-bold">
                  <Calculator className="h-4 w-4" /> Công thức & Quy tắc nhớ nhanh
                </div>
                <ul className="mt-2 space-y-1.5 leading-relaxed">
                  <li>• <strong>Three-Point:</strong> E = (a + 4m + b)/6 · SD = (b - a)/6</li>
                  <li>• <strong>2-value BVA [min,max]:</strong> min-1, min, max, max+1</li>
                  <li>• <strong>3-value BVA:</strong> thêm min+1 và max-1</li>
                  <li>• <strong>100% Branch ⇒ 100% Statement</strong> (ngược lại sai)</li>
                  <li>• <strong>State Transition:</strong> All &gt; Valid (0-switch) &gt; All-states</li>
                  <li>• <strong>QA</strong> = quy trình · <strong>Testing</strong> = sản phẩm (QC)</li>
                </ul>
              </div>
            </div>
          </aside>

          {/* Main Theory Content */}
          <div className="space-y-6 lg:col-span-9">
            {filteredChapters.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
                Không tìm thấy mục lý thuyết hoặc thuật ngữ nào khớp với &ldquo;{search}&rdquo;.
              </div>
            ) : (
              filteredChapters.map((ch) => {
                const chIndex = chapters.findIndex((c) => c.chapter === ch.chapter);
                const nextChapter = chIndex >= 0 && chIndex < chapters.length - 1 ? chapters[chIndex + 1] : null;

                return (
                  <div key={ch.chapter} className="space-y-5">
                    {/* Chapter Banner */}
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5 dark:border-indigo-900/60 dark:bg-indigo-950/30">
                      <div>
                        <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300">
                          <BookOpen className="h-5 w-5" />
                          <h2 className="text-lg font-bold">{ch.title_vi}</h2>
                        </div>
                        <p className="text-xs font-medium text-indigo-600/80 dark:text-indigo-300/80">
                          {ch.title_en}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/mindmap?chapter=${encodeURIComponent(ch.chapter)}`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-300 bg-white px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-300"
                        >
                          <GitBranch className="h-3.5 w-3.5" /> Sơ đồ tư duy
                        </Link>
                        <Link
                          href={`/practice?chapter=${encodeURIComponent(ch.chapter)}`}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                        >
                          Luyện câu hỏi {ch.chapter} <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>

                    {/* Keywords (Bilingual Glossary) */}
                    {ch.keywords && ch.keywords.length > 0 && (
                      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                        <button
                          type="button"
                          onClick={() => setShowKeywords((s) => !s)}
                          className="flex w-full items-center justify-between text-left"
                        >
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                            <Tags className="h-4 w-4 text-indigo-600" />
                            Từ khóa bắt buộc nhớ (Keywords · K1) ({ch.keywords.length})
                          </span>
                          <span className="text-xs font-medium text-indigo-600">
                            {showKeywords ? "Thu gọn" : "Mở rộng"}
                          </span>
                        </button>
                        {showKeywords && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {ch.keywords.map((kw, kIdx) => (
                              <span
                                key={kIdx}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
                              >
                                <strong className="text-slate-900 dark:text-white">{kw.en}</strong>
                                <span className="text-slate-400">·</span>
                                <span className="text-indigo-700 dark:text-indigo-300">{kw.vi}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Learning Objectives Table */}
                    {ch.learning_objectives_list && ch.learning_objectives_list.length > 0 && (
                      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                        <button
                          type="button"
                          onClick={() => setShowLOs((s) => !s)}
                          className="flex w-full items-center justify-between text-left"
                        >
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                            <ListChecks className="h-4 w-4 text-emerald-600" />
                            Mục tiêu học tập (Learning Objectives) ({ch.learning_objectives_list.length})
                          </span>
                          <span className="text-xs font-medium text-indigo-600">
                            {showLOs ? "Thu gọn" : "Mở rộng"}
                          </span>
                        </button>
                        {showLOs && (
                          <div className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                            {ch.learning_objectives_list.map((lo) => {
                              const loDone = completed.includes(lo.code);
                              return (
                                <div key={lo.code} className="flex flex-wrap items-center justify-between gap-2 py-2 text-xs">
                                  <div className="flex flex-1 items-start gap-2">
                                    <button
                                      type="button"
                                      onClick={() => toggleCompleted(lo.code)}
                                      className="mt-0.5 text-slate-400 hover:text-emerald-600"
                                      title="Đánh dấu đã học mục này"
                                    >
                                      {loDone ? (
                                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                      ) : (
                                        <Circle className="h-4 w-4" />
                                      )}
                                    </button>
                                    <div className="space-y-0.5">
                                      <div className="flex flex-wrap items-center gap-2">
                                        <span className="rounded bg-indigo-50 px-1.5 py-0.5 font-mono font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                                          {lo.code}
                                        </span>
                                        <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                                          {lo.k_level}
                                        </span>
                                        {viewLang !== "en" && (
                                          <span className="font-semibold text-slate-900 dark:text-white">{lo.vi}</span>
                                        )}
                                      </div>
                                      {viewLang !== "vi" && <div className="text-slate-500">{lo.en}</div>}
                                    </div>
                                  </div>
                                  <Link
                                    href={`/practice?lo=${encodeURIComponent(lo.code)}`}
                                    className="shrink-0 rounded-lg border border-indigo-200 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-600 hover:text-white dark:border-indigo-800 dark:text-indigo-300"
                                  >
                                    Luyện {lo.code} →
                                  </Link>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Detailed Sections */}
                    {ch.sections.map((sec, sIdx) => {
                      const secDone = completed.includes(sec.section);
                      const nextSec = sIdx < ch.sections.length - 1 ? ch.sections[sIdx + 1] : null;
                      return (
                        <section
                          key={sec.section}
                          id={`sec-${sec.section}`}
                          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                            <div>
                              {viewLang !== "en" && (
                                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                  {sec.title_vi || `${sec.section}. ${sec.title}`}
                                </h3>
                              )}
                              {viewLang !== "vi" && (
                                <p
                                  className={
                                    viewLang === "en"
                                      ? "text-base font-bold text-slate-900 dark:text-white"
                                      : "text-xs font-medium text-slate-500"
                                  }
                                >
                                  {sec.title_en || sec.title}
                                </p>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {sec.learning_objectives.map((lo) => (
                                <Link
                                  key={lo}
                                  href={`/practice?lo=${encodeURIComponent(lo)}`}
                                  className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-indigo-700 hover:bg-indigo-600 hover:text-white dark:bg-indigo-500/15 dark:text-indigo-300"
                                >
                                  {lo} →
                                </Link>
                              ))}
                            </div>
                          </div>

                          {sec.blocks && sec.blocks.length > 0 ? (
                            <div className="mt-4 space-y-4">
                              {sec.blocks.map((blk, bIdx) => (
                                <div
                                  key={bIdx}
                                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                                >
                                  {(blk.heading_vi || blk.heading_en) && (
                                    <div className="mb-3 border-b border-slate-200/80 pb-2 dark:border-slate-700/80">
                                      {viewLang !== "en" && blk.heading_vi && (
                                        <div className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
                                          {blk.heading_vi}
                                        </div>
                                      )}
                                      {viewLang !== "vi" && blk.heading_en && (
                                        <div
                                          className={
                                            viewLang === "en"
                                              ? "text-sm font-bold text-slate-900 dark:text-white"
                                              : "text-xs font-medium text-slate-500"
                                          }
                                        >
                                          {blk.heading_en}
                                        </div>
                                      )}
                                    </div>
                                  )}

                                  <div
                                    className={`grid gap-4 ${
                                      viewLang === "bilingual" ? "md:grid-cols-2" : "grid-cols-1"
                                    }`}
                                  >
                                    {viewLang !== "vi" && (
                                      <div className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                                        {viewLang === "bilingual" && (
                                          <div className="mb-1.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                                            English (Syllabus v4.0.1)
                                          </div>
                                        )}
                                        {Array.isArray(blk.en) ? (
                                          <ul className="space-y-2">
                                            {blk.en.map((item, k) => (
                                              <li key={k} className="flex gap-2">
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                                                <span>{item}</span>
                                              </li>
                                            ))}
                                          </ul>
                                        ) : (
                                          <p>{blk.en}</p>
                                        )}
                                      </div>
                                    )}

                                    {viewLang !== "en" && (
                                      <div
                                        className={`text-sm leading-relaxed text-slate-800 dark:text-slate-200 ${
                                          viewLang === "bilingual"
                                            ? "md:border-l md:border-slate-200 md:pl-4 dark:md:border-slate-700"
                                            : ""
                                        }`}
                                      >
                                        {viewLang === "bilingual" && (
                                          <div className="mb-1.5 text-[11px] font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                                            Dịch Tiếng Việt
                                          </div>
                                        )}
                                        {Array.isArray(blk.vi) ? (
                                          <ul className="space-y-2">
                                            {blk.vi.map((item, k) => (
                                              <li key={k} className="flex gap-2">
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                                                <span>{item}</span>
                                              </li>
                                            ))}
                                          </ul>
                                        ) : (
                                          <p>{blk.vi}</p>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                              {sec.key_points.map((pt, i) => (
                                <li key={i} className="flex gap-2.5">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {/* Section Completion & Next Navigation Footer */}
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                            <button
                              type="button"
                              onClick={() => toggleCompleted(sec.section)}
                              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                                secDone
                                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300"
                                  : "border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                              }`}
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {secDone ? `Đã hoàn thành mục ${sec.section}` : `Đánh dấu đã xong mục ${sec.section}`}
                            </button>

                            {nextSec ? (
                              <button
                                type="button"
                                onClick={() =>
                                  handleCompleteSectionAndNext(
                                    sec.section,
                                    sec.learning_objectives,
                                    undefined,
                                    nextSec.section
                                  )
                                }
                                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                              >
                                Hoàn thành & Sang mục {nextSec.section} <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            ) : nextChapter ? (
                              <button
                                type="button"
                                onClick={() =>
                                  handleCompleteSectionAndNext(
                                    sec.section,
                                    sec.learning_objectives,
                                    nextChapter.chapter
                                  )
                                }
                                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                              >
                                Hoàn thành & Sang {nextChapter.chapter} <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            ) : null}
                          </div>
                        </section>
                      );
                    })}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TheoryPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">Đang tải lý thuyết...</div>}>
      <TheoryContent />
    </Suspense>
  );
}
