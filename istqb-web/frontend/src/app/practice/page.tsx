"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  RotateCcw,
  Shuffle,
  Search,
} from "lucide-react";
import { apiFetch, getAuthToken, getStoredUser } from "@/lib/api";
import { QuestionItem } from "@/types/istqb";
import { QuestionCard } from "@/components/QuestionCard";
import { TheoryDrawer } from "@/components/TheoryDrawer";
import { AuthGate } from "@/components/AuthGate";
import { TheoryHighlightContext } from "@/lib/theoryMatch";

interface MetaLoItem {
  lo: string;
  chapter: string;
  title_vi: string;
  k_level: string;
  count: number;
}

interface MetaResp {
  total: number;
  chapters: { chapter: string; count: number }[];
  exams: { source_exam: string; label: string; count: number }[];
  kLevels: { k_level: string; count: number }[];
  los?: MetaLoItem[];
}

interface PartTarget {
  type: "lo" | "chapter" | "sourceExam";
  value: string;
  shortLabel: string;
  label: string;
  count: number;
}

interface AnswerCheckResp {
  isCorrect: boolean;
  correct_answers: string[];
  explanation?: string | null;
  explanation_vi?: string | null;
  explanation_images?: string[];
}

interface SavedPracticeState {
  filters: {
    chapter: string;
    sourceExam: string;
    loFilter: string;
    kLevel: string;
    search: string;
    shuffle: boolean;
  };
  idx: number;
  questionIds: string[];
  selectedMap: Record<string, string[]>;
  revealedMap: Record<string, AnswerCheckResp>;
  sessionStats: { correct: number; wrong: number };
}

function getStorageKey(): string {
  const u = getStoredUser();
  return `istqb_practice_state_${u?.id || "guest"}`;
}

function PracticeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlChapter = searchParams.get("chapter") || "";
  const urlSourceExam = searchParams.get("source_exam") || "";
  const urlLo = searchParams.get("lo") || "";
  const urlSearch = searchParams.get("q") || searchParams.get("search") || "";
  const hasExplicitUrlFilter = Boolean(urlChapter || urlSourceExam || urlLo || urlSearch);

  const [meta, setMeta] = useState<MetaResp | null>(null);
  const [chapter, setChapter] = useState(urlChapter);
  const [sourceExam, setSourceExam] = useState(urlSourceExam);
  const [loFilter, setLoFilter] = useState(urlLo);
  const [kLevel, setKLevel] = useState("");
  const [search, setSearch] = useState(urlSearch);
  const [shuffle, setShuffle] = useState(false);

  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [total, setTotal] = useState(0);
  const [idx, setIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadErr, setLoadErr] = useState<string | null>(null);

  const [selectedMap, setSelectedMap] = useState<Record<string, string[]>>({});
  const [revealedMap, setRevealedMap] = useState<Record<string, AnswerCheckResp>>({});
  const [revealingId, setRevealingId] = useState<string | null>(null);
  const [bookmarkedMap, setBookmarkedMap] = useState<Record<string, boolean>>({});
  const [notesMap, setNotesMap] = useState<Record<string, string>>({});
  const [theoryLo, setTheoryLo] = useState<string | null>(null);
  const [theoryCtx, setTheoryCtx] = useState<TheoryHighlightContext | null>(null);
  const [sessionStats, setSessionStats] = useState({ correct: 0, wrong: 0 });
  const [stateRestored, setStateRestored] = useState(false);

  const savedOrderRef = useRef<string[]>([]);
  const restoreIdxRef = useRef<number | null>(null);
  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const didInitRestoreRef = useRef(false);
  const expectedUrlQueryRef = useRef<string | null>(null);

  const syncUrlFilters = useCallback(
    (next: { chapter?: string; sourceExam?: string; loFilter?: string }) => {
      const params = new URLSearchParams();
      if (next.chapter) params.set("chapter", next.chapter);
      if (next.sourceExam) params.set("source_exam", next.sourceExam);
      if (next.loFilter) params.set("lo", next.loFilter);
      const qs = params.toString();
      expectedUrlQueryRef.current = qs;
      router.replace(qs ? `/practice?${qs}` : "/practice", { scroll: false });
    },
    [router]
  );

  useEffect(() => {
    apiFetch<MetaResp>("/api/questions/meta").then(setMeta).catch(() => {});
  }, []);

  // Restore saved practice state on mount (localStorage first, then MongoDB fallback)
  // On subsequent external URL changes (e.g. Link navigation), sync filters cleanly.
  useEffect(() => {
    const currentQuery = searchParams.toString();
    if (didInitRestoreRef.current) {
      if (expectedUrlQueryRef.current === currentQuery) {
        expectedUrlQueryRef.current = null;
        return;
      }
      restoreIdxRef.current = null;
      savedOrderRef.current = [];
      setChapter(urlChapter);
      setSourceExam(urlSourceExam);
      setLoFilter(urlLo);
      setSearch(urlSearch);
      setIdx(0);
      return;
    }
    didInitRestoreRef.current = true;

    let active = true;
    const applySaved = (saved: SavedPracticeState | null) => {
      if (!active) return;
      if (saved && saved.filters) {
        const sameAsUrl =
          !hasExplicitUrlFilter ||
          (saved.filters.chapter === urlChapter &&
            saved.filters.sourceExam === urlSourceExam &&
            saved.filters.loFilter === urlLo &&
            saved.filters.search === urlSearch);

        if (sameAsUrl) {
          setChapter(saved.filters.chapter || "");
          setSourceExam(saved.filters.sourceExam || "");
          setLoFilter(saved.filters.loFilter || "");
          setKLevel(saved.filters.kLevel || "");
          setSearch(saved.filters.search || "");
          setShuffle(Boolean(saved.filters.shuffle));
          setSelectedMap(saved.selectedMap || {});
          setRevealedMap(saved.revealedMap || {});
          setSessionStats(saved.sessionStats || { correct: 0, wrong: 0 });
          savedOrderRef.current = saved.questionIds || [];
          restoreIdxRef.current = typeof saved.idx === "number" ? saved.idx : 0;
          setIdx(restoreIdxRef.current);
          setStateRestored(true);
          return;
        } else if (saved.selectedMap || saved.revealedMap || saved.sessionStats) {
          // Preserve answered/revealed progress from prior parts when arriving via a new ?lo= / ?chapter= link
          setSelectedMap(saved.selectedMap || {});
          setRevealedMap(saved.revealedMap || {});
          setSessionStats(saved.sessionStats || { correct: 0, wrong: 0 });
        }
      }
      setStateRestored(true);
    };

    try {
      const raw = localStorage.getItem(getStorageKey());
      if (raw) {
        applySaved(JSON.parse(raw) as SavedPracticeState);
        return;
      }
    } catch {
      // ignore localStorage parse error
    }

    if (getAuthToken()) {
      apiFetch<{ state: SavedPracticeState | null }>("/api/practice/state")
        .then((res) => applySaved(res.state))
        .catch(() => applySaved(null));
    } else {
      applySaved(null);
    }

    return () => {
      active = false;
    };
  }, [searchParams, hasExplicitUrlFilter, urlChapter, urlSourceExam, urlLo, urlSearch]);

  // Hydrate user's saved notes & bookmarks
  useEffect(() => {
    if (!getAuthToken()) return;
    apiFetch<{
      items: { questionId: string; bookmarked: boolean; note: string }[];
    }>("/api/mistakes?all_notes=true")
      .then((res) => {
        const bMap: Record<string, boolean> = {};
        const nMap: Record<string, string> = {};
        for (const it of res.items) {
          if (it.bookmarked) bMap[it.questionId] = true;
          if (it.note) nMap[it.questionId] = it.note;
        }
        setBookmarkedMap(bMap);
        setNotesMap(nMap);
      })
      .catch(() => {});
  }, []);

  const fetchQuestions = useCallback(() => {
    if (!stateRestored || !getAuthToken()) return;
    setLoading(true);
    setLoadErr(null);
    const params = new URLSearchParams({ limit: "650" });
    if (chapter) params.set("chapter", chapter);
    if (sourceExam) params.set("source_exam", sourceExam);
    if (loFilter) params.set("lo", loFilter);
    if (kLevel) params.set("k_level", kLevel);
    if (search.trim()) params.set("search", search.trim());
    if (shuffle && savedOrderRef.current.length === 0) params.set("shuffle", "true");

    apiFetch<{ total: number; questions: QuestionItem[] }>(`/api/questions?${params.toString()}`)
      .then((res) => {
        let list = res.questions;
        // Preserve shuffled/exact question order from before reload
        if (savedOrderRef.current.length > 0) {
          const orderIdx = new Map(savedOrderRef.current.map((id, i) => [id, i]));
          list = [...list].sort(
            (a, b) => (orderIdx.get(a.id) ?? 999999) - (orderIdx.get(b.id) ?? 999999)
          );
          savedOrderRef.current = [];
        }
        setQuestions(list);
        setTotal(res.total);
        if (restoreIdxRef.current !== null) {
          const targetIdx = Math.min(Math.max(restoreIdxRef.current, 0), Math.max(list.length - 1, 0));
          setIdx(targetIdx);
          restoreIdxRef.current = null;
        } else {
          setIdx(0);
        }
      })
      .catch((e: Error) => setLoadErr(e.message))
      .finally(() => setLoading(false));
  }, [stateRestored, chapter, sourceExam, loFilter, kLevel, search, shuffle]);

  useEffect(() => {
    fetchQuestions();
    window.addEventListener("istqb-auth-changed", fetchQuestions);
    return () => window.removeEventListener("istqb-auth-changed", fetchQuestions);
  }, [fetchQuestions]);

  // Persist practice state to localStorage + MongoDB whenever user progresses or answers
  useEffect(() => {
    if (!stateRestored || loading || questions.length === 0) return;
    const payload: SavedPracticeState = {
      filters: { chapter, sourceExam, loFilter, kLevel, search, shuffle },
      idx,
      questionIds: questions.map((q) => q.id),
      selectedMap,
      revealedMap,
      sessionStats,
    };

    try {
      localStorage.setItem(getStorageKey(), JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }

    if (getAuthToken()) {
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
      syncTimerRef.current = setTimeout(() => {
        apiFetch("/api/practice/state", {
          method: "PUT",
          body: JSON.stringify(payload),
        }).catch(() => {});
      }, 600);
    }
  }, [stateRestored, loading, questions, chapter, sourceExam, loFilter, kLevel, search, shuffle, idx, selectedMap, revealedMap, sessionStats]);

  const current = questions[idx];

  const handleSelectChange = (next: string[]) => {
    if (!current || revealedMap[current.id]) return;
    setSelectedMap((prev) => ({ ...prev, [current.id]: next }));
  };

  const handleRevealAnswer = useCallback(async () => {
    if (!current || revealedMap[current.id]) return;
    const picked = selectedMap[current.id] || [];
    if (picked.length === 0) return;

    setRevealingId(current.id);
    try {
      const res = await apiFetch<AnswerCheckResp>("/api/practice/answer", {
        method: "POST",
        body: JSON.stringify({ questionId: current.id, selected: picked }),
      });
      setRevealedMap((prev) => ({ ...prev, [current.id]: res }));
      setSessionStats((st) => ({
        correct: st.correct + (res.isCorrect ? 1 : 0),
        wrong: st.wrong + (res.isCorrect ? 0 : 1),
      }));
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Không thể kiểm tra đáp án.");
    } finally {
      setRevealingId(null);
    }
  }, [current, revealedMap, selectedMap]);

  const handleResetSession = () => {
    if (!window.confirm("Bạn muốn xóa tiến độ phiên luyện tập này để làm lại từ câu 1?")) return;
    setIdx(0);
    setSelectedMap({});
    setRevealedMap({});
    setSessionStats({ correct: 0, wrong: 0 });
    savedOrderRef.current = [];
    try {
      localStorage.removeItem(getStorageKey());
    } catch {
      // ignore
    }
    if (getAuthToken()) {
      apiFetch("/api/practice/state", { method: "PUT", body: JSON.stringify(null) }).catch(() => {});
    }
  };

  // Keyboard shortcuts: Left/Right arrows, A-E select, Enter reveal answer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        setIdx((i) => Math.min(i + 1, Math.max(questions.length - 1, 0)));
      } else if (e.key === "ArrowLeft") {
        setIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && current && !revealedMap[current.id]) {
        if ((selectedMap[current.id]?.length || 0) > 0) {
          e.preventDefault();
          handleRevealAnswer();
        }
      } else if (current && !revealedMap[current.id]) {
        const k = e.key.toLowerCase();
        if (["a", "b", "c", "d", "e"].includes(k) && current.options.some((o) => o.key === k)) {
          const curSel = selectedMap[current.id] || [];
          const isMulti = (current.select_count || 1) > 1;
          const next = isMulti
            ? curSel.includes(k)
              ? curSel.filter((x) => x !== k)
              : [...curSel, k]
            : [k];
          handleSelectChange(next);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const handleToggleBookmark = async (qId: string) => {
    const next = !bookmarkedMap[qId];
    setBookmarkedMap((prev) => ({ ...prev, [qId]: next }));
    await apiFetch(`/api/mistakes/${encodeURIComponent(qId)}`, {
      method: "PATCH",
      body: JSON.stringify({ bookmarked: next }),
    }).catch(() => {
      setBookmarkedMap((prev) => ({ ...prev, [qId]: !next }));
    });
  };

  const handleSaveNote = async (qId: string, note: string) => {
    await apiFetch(`/api/mistakes/${encodeURIComponent(qId)}`, {
      method: "PATCH",
      body: JSON.stringify({ note }),
    });
    setNotesMap((prev) => ({ ...prev, [qId]: note }));
  };

  // Determine current part navigation (LO -> Chapter -> Exam Set) so users can jump between parts right on the question screen
  const partNav = useMemo<{
    currentLabel: string;
    prevPart: PartTarget | null;
    nextPart: PartTarget | null;
  }>(() => {
    if (loFilter && meta?.los && meta.los.length > 0) {
      const allLos = meta.los;
      const curAllIdx = allLos.findIndex((x) => x.lo === loFilter);
      const prevItem =
        curAllIdx > 0
          ? [...allLos.slice(0, curAllIdx)].reverse().find((x) => x.count > 0) || null
          : null;
      const nextItem =
        curAllIdx >= 0
          ? allLos.slice(curAllIdx + 1).find((x) => x.count > 0) || null
          : allLos.find((x) => x.count > 0) || null;
      const curItem = curAllIdx >= 0 ? allLos[curAllIdx] : null;
      return {
        currentLabel: curItem ? `${curItem.lo}${curItem.title_vi ? ` · ${curItem.title_vi}` : ""}` : loFilter,
        prevPart: prevItem
          ? {
              type: "lo",
              value: prevItem.lo,
              shortLabel: prevItem.lo,
              label: `${prevItem.lo} (${prevItem.count} câu)`,
              count: prevItem.count,
            }
          : null,
        nextPart: nextItem
          ? {
              type: "lo",
              value: nextItem.lo,
              shortLabel: nextItem.lo,
              label: `${nextItem.lo} (${nextItem.count} câu)`,
              count: nextItem.count,
            }
          : null,
      };
    }

    if (chapter && meta?.chapters && meta.chapters.length > 0) {
      const curIdx = meta.chapters.findIndex((c) => c.chapter === chapter);
      const prev = curIdx > 0 ? meta.chapters[curIdx - 1] : null;
      const next = curIdx >= 0 && curIdx < meta.chapters.length - 1 ? meta.chapters[curIdx + 1] : null;
      return {
        currentLabel: chapter,
        prevPart: prev
          ? {
              type: "chapter",
              value: prev.chapter,
              shortLabel: prev.chapter,
              label: `${prev.chapter} (${prev.count} câu)`,
              count: prev.count,
            }
          : null,
        nextPart: next
          ? {
              type: "chapter",
              value: next.chapter,
              shortLabel: next.chapter,
              label: `${next.chapter} (${next.count} câu)`,
              count: next.count,
            }
          : null,
      };
    }

    if (sourceExam && meta?.exams && meta.exams.length > 0) {
      const curIdx = meta.exams.findIndex((ex) => ex.source_exam === sourceExam);
      const cur = curIdx >= 0 ? meta.exams[curIdx] : null;
      const prev = curIdx > 0 ? meta.exams[curIdx - 1] : null;
      const next = curIdx >= 0 && curIdx < meta.exams.length - 1 ? meta.exams[curIdx + 1] : null;
      return {
        currentLabel: cur?.label || sourceExam,
        prevPart: prev
          ? {
              type: "sourceExam",
              value: prev.source_exam,
              shortLabel: prev.label,
              label: `${prev.label} (${prev.count} câu)`,
              count: prev.count,
            }
          : null,
        nextPart: next
          ? {
              type: "sourceExam",
              value: next.source_exam,
              shortLabel: next.label,
              label: `${next.label} (${next.count} câu)`,
              count: next.count,
            }
          : null,
      };
    }

    return { currentLabel: "", prevPart: null, nextPart: null };
  }, [loFilter, chapter, sourceExam, meta]);

  const handleSwitchLo = useCallback(
    (nextLoCode: string, markCurrentComplete = false) => {
      if (markCurrentComplete && loFilter && getAuthToken()) {
        apiFetch("/api/theory/progress", {
          method: "POST",
          body: JSON.stringify({ itemId: loFilter, completed: true }),
        }).catch(() => {});
      }
      restoreIdxRef.current = null;
      savedOrderRef.current = [];
      setChapter("");
      setSourceExam("");
      setSearch("");
      setLoFilter(nextLoCode);
      setIdx(0);
      if (theoryLo) {
        setTheoryLo(nextLoCode);
      }
      syncUrlFilters({ loFilter: nextLoCode });
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [loFilter, theoryLo, syncUrlFilters]
  );

  const handleSwitchPart = useCallback(
    (target: PartTarget, markCurrentComplete = false) => {
      if (target.type === "lo") {
        handleSwitchLo(target.value, markCurrentComplete);
        return;
      }
      restoreIdxRef.current = null;
      savedOrderRef.current = [];
      if (target.type === "chapter") {
        setChapter(target.value);
        setLoFilter("");
        setIdx(0);
        syncUrlFilters({ chapter: target.value, sourceExam });
      } else {
        setSourceExam(target.value);
        setLoFilter("");
        setIdx(0);
        syncUrlFilters({ chapter, sourceExam: target.value });
      }
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [handleSwitchLo, chapter, sourceExam, syncUrlFilters]
  );

  const handleResetCurrentPart = () => {
    const qIds = new Set(questions.map((q) => q.id));
    setIdx(0);
    setSelectedMap((prev) => {
      const next = { ...prev };
      for (const id of qIds) delete next[id];
      return next;
    });
    setRevealedMap((prev) => {
      const next = { ...prev };
      for (const id of qIds) delete next[id];
      return next;
    });
  };

  const partAnsweredCount = questions.filter((q) => Boolean(revealedMap[q.id])).length;
  const partCorrectCount = questions.filter((q) => revealedMap[q.id]?.isCorrect).length;
  const showPartCompletionBanner =
    questions.length > 0 &&
    (partAnsweredCount === questions.length ||
      (idx >= questions.length - 1 && Boolean(current && revealedMap[current.id])));
  const selectableLos = (meta?.los || []).filter(
    (item) => (!chapter || item.chapter === chapter) && (item.count > 0 || item.lo === loFilter)
  );

  return (
    <AuthGate title="Đăng nhập để vào Luyện tập trắc nghiệm">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              Luyện tập câu hỏi (Chọn đáp án rồi bấm Xem đáp án)
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              Vị trí câu đang làm và đáp án đã chọn được tự động lưu khi tải lại trang. Mọi câu sai tự lưu vào <strong>Kho câu sai</strong>.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold dark:border-slate-800 dark:bg-slate-900">
              <span className="text-emerald-600">Đúng: {sessionStats.correct}</span>
              <span className="text-slate-300">|</span>
              <span className="text-rose-600">Sai: {sessionStats.wrong}</span>
            </div>
            <button
              type="button"
              onClick={handleResetSession}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              title="Làm lại từ câu 1"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Làm lại
            </button>
          </div>
        </div>

        {/* Filters bar */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <Filter className="h-3.5 w-3.5" /> Bộ lọc câu hỏi ({total} kết quả)
            </div>
            {questions.length > 0 && (
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-slate-500">Nhảy tới câu:</span>
                <input
                  type="number"
                  min={1}
                  max={questions.length}
                  value={idx + 1}
                  onChange={(e) => {
                    const v = parseInt(e.target.value, 10);
                    if (!Number.isNaN(v)) {
                      setIdx(Math.min(Math.max(v - 1, 0), questions.length - 1));
                    }
                  }}
                  className="w-16 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-center font-semibold dark:border-slate-700 dark:bg-slate-800"
                />
                <span className="text-slate-400">/ {questions.length}</span>
              </div>
            )}
          </div>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
            <select
              value={chapter}
              onChange={(e) => {
                const nextChapter = e.target.value;
                restoreIdxRef.current = null;
                savedOrderRef.current = [];
                setChapter(nextChapter);
                setLoFilter("");
                syncUrlFilters({ chapter: nextChapter, sourceExam });
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="">Tất cả 6 Chương</option>
              {meta?.chapters.map((c) => (
                <option key={c.chapter} value={c.chapter}>
                  {c.chapter} ({c.count} câu)
                </option>
              ))}
            </select>

            <select
              value={loFilter}
              onChange={(e) => {
                const nextLo = e.target.value;
                if (nextLo) {
                  handleSwitchLo(nextLo, false);
                } else {
                  restoreIdxRef.current = null;
                  savedOrderRef.current = [];
                  setLoFilter("");
                  syncUrlFilters({ chapter, sourceExam });
                }
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="">Tất cả mục (LO)</option>
              {selectableLos.map((l) => (
                <option key={l.lo} value={l.lo}>
                  {l.lo} ({l.count} câu)
                </option>
              ))}
            </select>

            <select
              value={sourceExam}
              onChange={(e) => {
                const nextExam = e.target.value;
                restoreIdxRef.current = null;
                savedOrderRef.current = [];
                setSourceExam(nextExam);
                syncUrlFilters({ chapter, sourceExam: nextExam, loFilter });
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="">Tất cả Bộ đề</option>
              {meta?.exams.map((ex) => (
                <option key={ex.source_exam} value={ex.source_exam}>
                  {ex.label} ({ex.count})
                </option>
              ))}
            </select>

            <select
              value={kLevel}
              onChange={(e) => {
                restoreIdxRef.current = null;
                savedOrderRef.current = [];
                setKLevel(e.target.value);
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="">Tất cả K-Level</option>
              {meta?.kLevels.map((k) => (
                <option key={k.k_level} value={k.k_level}>
                  {k.k_level} ({k.count} câu)
                </option>
              ))}
            </select>

            <div className="relative">
              <Search className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  restoreIdxRef.current = null;
                  savedOrderRef.current = [];
                  setSearch(e.target.value);
                }}
                placeholder="Tìm từ khóa hoặc FL-4.2.2..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-8 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                restoreIdxRef.current = null;
                savedOrderRef.current = [];
                setShuffle((s) => !s);
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                shuffle
                  ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              <Shuffle className="h-3.5 w-3.5" />
              {shuffle ? "Đang xáo trộn" : "Xáo trộn câu"}
            </button>
          </div>

          {(partNav.currentLabel || loFilter) && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-100 bg-indigo-50/60 px-3 py-2 text-xs dark:border-indigo-900/50 dark:bg-indigo-950/30">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                  Phần hiện tại: {partNav.currentLabel || loFilter}
                </span>
                {questions.length > 0 && (
                  <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    Đã trả lời {partAnsweredCount}/{questions.length}
                  </span>
                )}
                {loFilter && (
                  <button
                    type="button"
                    onClick={() => {
                      restoreIdxRef.current = null;
                      setLoFilter("");
                      syncUrlFilters({ chapter, sourceExam });
                    }}
                    className="text-rose-600 hover:underline"
                  >
                    Xóa lọc mục
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {partNav.prevPart && (
                  <button
                    type="button"
                    onClick={() => handleSwitchPart(partNav.prevPart!, false)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <ArrowLeft className="h-3 w-3" /> {partNav.prevPart.shortLabel}
                  </button>
                )}
                {partNav.nextPart && (
                  <button
                    type="button"
                    onClick={() => handleSwitchPart(partNav.nextPart!, false)}
                    className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-indigo-700"
                  >
                    Sang {partNav.nextPart.shortLabel} <ArrowRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Main Question Area */}
        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
            Đang tải bộ câu hỏi...
          </div>
        ) : loadErr ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm text-rose-700">
            {loadErr}
          </div>
        ) : !current ? (
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
            <p>Không tìm thấy câu hỏi nào phù hợp với bộ lọc hiện tại.</p>
            {partNav.nextPart && (
              <button
                type="button"
                onClick={() => handleSwitchPart(partNav.nextPart!, false)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Sang phần tiếp theo ({partNav.nextPart.label}) <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <QuestionCard
              key={current.id}
              question={current}
              indexLabel={`Câu ${idx + 1} / ${questions.length}`}
              selected={selectedMap[current.id] || []}
              onChangeSelected={handleSelectChange}
              revealResult={Boolean(revealedMap[current.id])}
              onRevealAnswer={handleRevealAnswer}
              revealing={revealingId === current.id}
              correctAnswers={revealedMap[current.id]?.correct_answers}
              explanation={revealedMap[current.id]?.explanation}
              explanationVi={revealedMap[current.id]?.explanation_vi}
              explanationImages={revealedMap[current.id]?.explanation_images}
              bookmarked={Boolean(bookmarkedMap[current.id])}
              onToggleBookmark={() => handleToggleBookmark(current.id)}
              note={notesMap[current.id] || ""}
              onSaveNote={(n) => handleSaveNote(current.id, n)}
              onOpenTheory={(lo, ctx) => {
                setTheoryLo(lo);
                setTheoryCtx(ctx || null);
              }}
              disabled={Boolean(revealedMap[current.id])}
            />

            {showPartCompletionBanner && (partNav.nextPart || partNav.prevPart || partNav.currentLabel) && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 dark:border-emerald-800/60 dark:bg-emerald-950/30">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    {partAnsweredCount === questions.length
                      ? `Đã hoàn thành ${partNav.currentLabel || "bộ câu hỏi hiện tại"}!`
                      : `Bạn đã tới câu cuối của ${partNav.currentLabel || "phần này"}`}
                  </div>
                  <p className="text-xs text-emerald-700 dark:text-emerald-400">
                    Đã kiểm tra {partAnsweredCount}/{questions.length} câu · Đúng {partCorrectCount}/{partAnsweredCount || 0} câu.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetCurrentPart}
                    className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-white px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-300"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Làm lại phần này
                  </button>
                  {partNav.prevPart && (
                    <button
                      type="button"
                      onClick={() => handleSwitchPart(partNav.prevPart!, false)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> {partNav.prevPart.shortLabel}
                    </button>
                  )}
                  {partNav.nextPart && (
                    <button
                      type="button"
                      onClick={() => handleSwitchPart(partNav.nextPart!, true)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      Hoàn thành & Sang {partNav.nextPart.label} <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Bottom navigation controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIdx((i) => Math.max(0, i - 1))}
                disabled={idx === 0}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <ChevronLeft className="h-4 w-4" /> Câu trước
              </button>

              <span className="hidden text-xs text-slate-400 sm:inline">
                Phím tắt: A–E chọn · Enter xem đáp án · ←/→ chuyển câu
              </span>

              {idx >= questions.length - 1 && partNav.nextPart ? (
                <button
                  type="button"
                  onClick={() => handleSwitchPart(partNav.nextPart!, true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  Hoàn thành & Sang {partNav.nextPart.shortLabel} <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIdx((i) => Math.min(questions.length - 1, i + 1))}
                  disabled={idx >= questions.length - 1}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-40"
                >
                  Câu tiếp theo <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        )}

        <TheoryDrawer
          lo={theoryLo}
          onClose={() => {
            setTheoryLo(null);
            setTheoryCtx(null);
          }}
          activePracticeLo={loFilter}
          onSwitchPracticeLo={(code) => handleSwitchLo(code, false)}
          highlightContext={theoryCtx}
        />
      </div>
    </AuthGate>
  );
}

export default function PracticePage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">Đang khởi tạo chế độ luyện tập...</div>}>
      <PracticeContent />
    </Suspense>
  );
}
