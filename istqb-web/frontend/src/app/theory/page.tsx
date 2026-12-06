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
  RotateCcw,
  Search,
  Tags,
} from "lucide-react";
import { apiFetch, getAuthToken } from "@/lib/api";
import { TheoryBlock, TheoryChapter, TheorySection } from "@/types/istqb";

type ViewLang = "bilingual" | "vi" | "en";

interface ProgressStat {
  total: number;
  answered: number;
  correct: number;
}

interface TheoryProgressResp {
  completedTheory: string[];
  loStats?: Record<string, ProgressStat>;
  sectionStats?: Record<string, ProgressStat>;
}

function TheoryContent() {
  const searchParams = useSearchParams();
  const [chapters, setChapters] = useState<TheoryChapter[]>([]);
  const [activeChapter, setActiveChapter] = useState<string>(searchParams.get("chapter") || "Chapter 1");
  const [viewLang, setViewLang] = useState<ViewLang>("bilingual");
  const [showKeywords, setShowKeywords] = useState(true);
  const [showLOs, setShowLOs] = useState(true);
  const [completed, setCompleted] = useState<string[]>([]);
  const [loStats, setLoStats] = useState<Record<string, ProgressStat>>({});
  const [sectionStats, setSectionStats] = useState<Record<string, ProgressStat>>({});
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
      let localDone: string[] = [];
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("istqb_theory_done");
          if (raw) localDone = JSON.parse(raw);
        } catch {
          // ignore
        }
      }

      if (getAuthToken()) {
        apiFetch<TheoryProgressResp>("/api/theory/progress")
          .then((res) => {
            const serverDone = res.completedTheory || [];
            const merged = [...new Set([...serverDone, ...localDone])];
            setCompleted(merged);
            if (res.loStats) setLoStats(res.loStats);
            if (res.sectionStats) setSectionStats(res.sectionStats);

            // Sync any guest localStorage completions up to account
            const missingOnServer = localDone.filter((id) => !serverDone.includes(id));
            if (missingOnServer.length > 0) {
              apiFetch("/api/theory/progress", {
                method: "POST",
                body: JSON.stringify({ itemIds: missingOnServer, completed: true }),
              }).catch(() => {});
            }
          })
          .catch(() => {
            setCompleted(localDone);
          });
      } else {
        setCompleted(localDone);
      }
    };
    loadProgress();
    window.addEventListener("istqb-auth-changed", loadProgress);
    return () => window.removeEventListener("istqb-auth-changed", loadProgress);
  }, []);

  const isLoDone = (loCode: string) => {
    if (completed.includes(loCode)) return true;
    const st = loStats[loCode];
    return Boolean(st && st.total > 0 && st.answered >= st.total);
  };

  const isSectionDone = (sec: TheorySection) => {
    if (completed.includes(sec.section)) return true;
    const st = sectionStats[sec.section];
    if (st && st.total > 0 && st.answered >= st.total) return true;
    const losWithQs = sec.learning_objectives.filter((lo) => (loStats[lo]?.total || 0) > 0);
    const checkLos = losWithQs.length > 0 ? losWithQs : sec.learning_objectives;
    return checkLos.length > 0 && checkLos.every((lo) => isLoDone(lo));
  };

  const updateCompletedBatch = async (itemIds: string[], nextState: boolean) => {
    const cleanIds = [...new Set(itemIds.filter(Boolean))];
    if (cleanIds.length === 0) return;

    const updated = nextState
      ? [...new Set([...completed, ...cleanIds])]
      : completed.filter((x) => !cleanIds.includes(x));
    setCompleted(updated);

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("istqb_theory_done", JSON.stringify(updated));
      } catch {
        // ignore
      }
    }

    if (getAuthToken()) {
      await apiFetch("/api/theory/progress", {
        method: "POST",
        body: JSON.stringify({ itemIds: cleanIds, completed: nextState }),
      }).catch(() => {});
    }
  };

  const toggleLoCompleted = async (loCode: string, parentCh?: TheoryChapter) => {
    const nextState = !isLoDone(loCode);
    const ids = [loCode];

    if (parentCh) {
      const parentSec = parentCh.sections.find((s) => s.learning_objectives.includes(loCode));
      if (parentSec) {
        if (nextState) {
          const othersDone = parentSec.learning_objectives
            .filter((x) => x !== loCode)
            .every((x) => isLoDone(x));
          if (othersDone) ids.push(parentSec.section);
        } else {
          ids.push(parentSec.section);
        }
      }
    }
    await updateCompletedBatch(ids, nextState);
  };

  const toggleSectionCompleted = async (sec: TheorySection) => {
    const nextState = !isSectionDone(sec);
    await updateCompletedBatch([sec.section, ...sec.learning_objectives], nextState);
  };

  const handleCompleteSectionAndNext = async (
    secId: string,
    secLos: string[],
    nextChapterName?: string,
    nextSectionId?: string
  ) => {
    await updateCompletedBatch([secId, ...secLos], true);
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

  const allSections = chapters.flatMap((c) => c.sections);
  const allSectionIds = allSections.map((s) => s.section);
  const doneSectionsCount = allSections.filter((s) => isSectionDone(s)).length;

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
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Chapter Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="space-y-1.5 rounded-2xl border border-slate-200 bg-white p-2.5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-5.5rem)] lg:overflow-y-auto dark:border-slate-800 dark:bg-slate-900">
              {chapters.map((ch) => {
                const isAct = !query && activeChapter === ch.chapter;
                const chDone = ch.sections.filter((s) => isSectionDone(s)).length;
                const isAllDone = ch.sections.length > 0 && chDone === ch.sections.length;
                const chQTotal = ch.sections.reduce(
                  (acc, s) => acc + (sectionStats[s.section]?.total || 0),
                  0
                );
                const chQAnswered = ch.sections.reduce(
                  (acc, s) => acc + (sectionStats[s.section]?.answered || 0),
                  0
                );
                return (
                  <button
                    key={ch.chapter}
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setActiveChapter(ch.chapter);
                    }}
                    className={`w-full rounded-xl px-2.5 py-2 text-left transition ${
                      isAct
                        ? "bg-indigo-600 text-white shadow-xs"
                        : isAllDone
                        ? "border border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 dark:border-emerald-800/60 dark:bg-emerald-950/20"
                        : "hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1.5">
                      <span className={`text-[13px] leading-snug font-bold ${isAct ? "text-white" : "text-slate-900 dark:text-white"}`}>
                        {ch.title_vi}
                      </span>
                      <span
                        className={`mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          isAct
                            ? "bg-white/20 text-white"
                            : isAllDone
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                            : chDone > 0
                            ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
                            : "text-emerald-600"
                        }`}
                      >
                        {isAllDone && <CheckCircle2 className="h-3 w-3" />}
                        {chDone}/{ch.sections.length}
                      </span>
                    </div>
                    <div className={`mt-0.5 truncate text-[11px] ${isAct ? "text-indigo-100" : "text-slate-500"}`} title={ch.title_en}>
                      {ch.title_en}
                    </div>
                    {chQTotal > 0 && chQAnswered > 0 && (
                      <div
                        className={`mt-0.5 text-[10px] font-semibold ${
                          isAct ? "text-emerald-200" : "text-emerald-600 dark:text-emerald-400"
                        }`}
                      >
                        Đã làm {chQAnswered}/{chQTotal} câu trắc nghiệm
                      </div>
                    )}
                  </button>
                );
              })}

              {/* Quick Formula Cheat Card */}
              <div className="mt-2.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-[11px] text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-200">
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <Calculator className="h-3.5 w-3.5" /> Công thức & Quy tắc nhớ nhanh
                </div>
                <ul className="mt-1.5 space-y-1 leading-snug">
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
          <div className="space-y-6 lg:col-span-8 xl:col-span-9">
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
                              const loDone = isLoDone(lo.code);
                              const st = loStats[lo.code];
                              return (
                                <div key={lo.code} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs">
                                  <div className="flex flex-1 items-start gap-2">
                                    <button
                                      type="button"
                                      onClick={() => toggleLoCompleted(lo.code, ch)}
                                      className="mt-0.5 text-slate-400 hover:text-emerald-600"
                                      title="Đánh dấu hoàn thành / bỏ hoàn thành mục này"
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
                                        {st && st.total > 0 && (
                                          <span
                                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                              st.answered >= st.total
                                                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300"
                                                : st.answered > 0
                                                ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                                                : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                                            }`}
                                          >
                                            {st.answered >= st.total
                                              ? `✓ Đã xong ${st.answered}/${st.total} câu`
                                              : `${st.answered}/${st.total} câu`}
                                          </span>
                                        )}
                                        {viewLang !== "en" && (
                                          <span className="font-semibold text-slate-900 dark:text-white">{lo.vi}</span>
                                        )}
                                      </div>
                                      {viewLang !== "vi" && <div className="text-slate-500">{lo.en}</div>}
                                    </div>
                                  </div>
                                  <div className="flex shrink-0 items-center gap-1.5">
                                    {st && st.answered > 0 && (
                                      <Link
                                        href={`/practice?lo=${encodeURIComponent(lo.code)}&redo=1`}
                                        className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 hover:bg-amber-500 hover:text-white dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-300"
                                        title={`Xóa kết quả cũ và làm lại từ đầu mục ${lo.code}`}
                                      >
                                        <RotateCcw className="h-3 w-3" /> Làm lại câu
                                      </Link>
                                    )}
                                    <Link
                                      href={`/practice?lo=${encodeURIComponent(lo.code)}`}
                                      className="rounded-lg border border-indigo-200 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-600 hover:text-white dark:border-indigo-800 dark:text-indigo-300"
                                    >
                                      {st && st.answered >= st.total && st.total > 0
                                        ? `Xem ${lo.code} →`
                                        : `Luyện ${lo.code} →`}
                                    </Link>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Detailed Sections */}
                    {ch.sections.map((sec, sIdx) => {
                      const secDone = isSectionDone(sec);
                      const secStat = sectionStats[sec.section];
                      const secPracticeQuery = `chapter=${encodeURIComponent(ch.chapter)}&los=${encodeURIComponent(
                        sec.learning_objectives.join(",")
                      )}&section=${encodeURIComponent(sec.section)}`;
                      const nextSec = sIdx < ch.sections.length - 1 ? ch.sections[sIdx + 1] : null;
                      return (
                        <section
                          key={sec.section}
                          id={`sec-${sec.section}`}
                          className={`scroll-mt-24 rounded-2xl border bg-white p-5 shadow-xs dark:bg-slate-900 ${
                            secDone
                              ? "border-emerald-300/80 dark:border-emerald-800/70"
                              : "border-slate-200 dark:border-slate-800"
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                {viewLang !== "en" && (
                                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                    {sec.title_vi || `${sec.section}. ${sec.title}`}
                                  </h3>
                                )}
                                {secDone && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                                    <CheckCircle2 className="h-3 w-3" /> Đã hoàn thành
                                  </span>
                                )}
                                {secStat && secStat.total > 0 && (
                                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                    Đã làm {secStat.answered}/{secStat.total} câu
                                  </span>
                                )}
                              </div>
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
                              {sec.learning_objectives.map((lo) => {
                                const lDone = isLoDone(lo);
                                return (
                                  <Link
                                    key={lo}
                                    href={`/practice?lo=${encodeURIComponent(lo)}`}
                                    className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold transition ${
                                      lDone
                                        ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-600 hover:text-white dark:bg-emerald-500/20 dark:text-emerald-300"
                                        : "bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white dark:bg-indigo-500/15 dark:text-indigo-300"
                                    }`}
                                  >
                                    {lDone && <CheckCircle2 className="h-3 w-3" />}
                                    {lo} →
                                  </Link>
                                );
                              })}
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
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => toggleSectionCompleted(sec)}
                                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                                  secDone
                                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300"
                                    : "border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                                }`}
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                {secDone ? `Đã hoàn thành mục ${sec.section}` : `Đánh dấu đã xong mục ${sec.section}`}
                              </button>

                              {secStat && secStat.total > 0 && (
                                <Link
                                  href={`/practice?${secPracticeQuery}`}
                                  className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-600 hover:text-white dark:border-indigo-800 dark:bg-indigo-950/30 dark:text-indigo-300"
                                >
                                  Luyện mục {sec.section} ({secStat.total} câu) →
                                </Link>
                              )}

                              {secStat && secStat.answered > 0 && (
                                <Link
                                  href={`/practice?${secPracticeQuery}&redo=1`}
                                  className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-500 hover:text-white dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-300"
                                >
                                  <RotateCcw className="h-3.5 w-3.5" /> Làm lại câu mục {sec.section}
                                </Link>
                              )}
                            </div>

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
