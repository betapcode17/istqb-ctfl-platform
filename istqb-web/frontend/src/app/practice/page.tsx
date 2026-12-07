"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Filter,
  RotateCcw,
  Shuffle,
  Search,
} from "lucide-react";
import { apiFetch, getAuthToken, getStoredUser } from "@/lib/api";
import { QuestionItem, TheoryChapter } from "@/types/istqb";
import { QuestionCard } from "@/components/QuestionCard";
import { TheoryDrawer } from "@/components/TheoryDrawer";
import { AuthGate } from "@/components/AuthGate";
import { fetchAllTheoryChapters, TheoryHighlightContext } from "@/lib/theoryMatch";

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
  revealedOnly?: boolean;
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
  const urlLos = searchParams.get("los") || "";
  const urlSection = searchParams.get("section") || "";
  const urlRedo = searchParams.get("redo") === "1";
  const urlSearch = searchParams.get("q") || searchParams.get("search") || "";
  const hasExplicitUrlFilter = Boolean(
    urlChapter || urlSourceExam || urlLo || urlLos || urlSearch
  );

  const [meta, setMeta] = useState<MetaResp | null>(null);
  const [theoryChapters, setTheoryChapters] = useState<TheoryChapter[]>([]);
  const [completedItems, setCompletedItems] = useState<string[]>([]);
  const [loQuestionProgress, setLoQuestionProgress] = useState<
    Record<string, { total: number; answered: number; correct: number }>
  >({});
  const [chapter, setChapter] = useState(urlChapter);
  const [sourceExam, setSourceExam] = useState(urlSourceExam);
  const [loFilter, setLoFilter] = useState(urlLo);
  const [losFilter, setLosFilter] = useState(urlLos);
  const [sectionLabel, setSectionLabel] = useState(urlSection);
  const [kLevel, setKLevel] = useState("");
  const [search, setSearch] = useState(urlSearch);
  const [shuffle, setShuffle] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"all" | "unanswered" | "answered" | "wrong">("all");

  const [rawQuestions, setRawQuestions] = useState<QuestionItem[]>([]);
  const [total, setTotal] = useState(0);
  const [idx, setIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadErr, setLoadErr] = useState<string | null>(null);

  const [selectedMap, setSelectedMap] = useState<Record<string, string[]>>({});
  const [revealedMap, setRevealedMap] = useState<Record<string, AnswerCheckResp>>({});
  const [revealingId, setRevealingId] = useState<string | null>(null);
  const [revealingAll, setRevealingAll] = useState(false);
  const [bookmarkedMap, setBookmarkedMap] = useState<Record<string, boolean>>({});
  const [notesMap, setNotesMap] = useState<Record<string, string>>({});
  const [theoryLo, setTheoryLo] = useState<string | null>(null);
  const [theoryCtx, setTheoryCtx] = useState<TheoryHighlightContext | null>(null);
  const [sessionStats, setSessionStats] = useState({ correct: 0, wrong: 0 });
  const [stateRestored, setStateRestored] = useState(false);

  const savedOrderRef = useRef<string[]>([]);
  const restoreIdxRef = useRef<number | null>(null);
  const pendingRedoRef = useRef<boolean>(urlRedo);
  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const didInitRestoreRef = useRef(false);
  const expectedUrlQueryRef = useRef<string | null>(null);

  const syncUrlFilters = useCallback(
    (next: {
      chapter?: string;
      sourceExam?: string;
      loFilter?: string;
      losFilter?: string;
      sectionLabel?: string;
    }) => {
      const params = new URLSearchParams();
      if (next.chapter) params.set("chapter", next.chapter);
      if (next.sourceExam) params.set("source_exam", next.sourceExam);
      if (next.loFilter) params.set("lo", next.loFilter);
      if (next.losFilter) params.set("los", next.losFilter);
      if (next.sectionLabel) params.set("section", next.sectionLabel);
      const qs = params.toString();
      expectedUrlQueryRef.current = qs;
      router.replace(qs ? `/practice?${qs}` : "/practice", { scroll: false });
    },
    [router]
  );

  useEffect(() => {
    apiFetch<MetaResp>("/api/questions/meta").then(setMeta).catch(() => {});
    fetchAllTheoryChapters().then(setTheoryChapters).catch(() => {});
    if (getAuthToken()) {
      apiFetch<{
        completedTheory: string[];
        loStats?: Record<string, { total: number; answered: number; correct: number }>;
      }>("/api/theory/progress")
        .then((res) => {
          setCompletedItems(res.completedTheory || []);
          if (res.loStats) setLoQuestionProgress(res.loStats);
        })
        .catch(() => {});
    }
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
      if (urlRedo) pendingRedoRef.current = true;
      setChapter(urlChapter);
      setSourceExam(urlSourceExam);
      setLoFilter(urlLo);
      setLosFilter(urlLos);
      setSectionLabel(urlSection);
      setSearch(urlSearch);
      setStatusFilter("all");
      setIdx(0);
      return;
    }
    didInitRestoreRef.current = true;

    let active = true;
    const applySaved = (saved: SavedPracticeState | null) => {
      if (!active) return;
      if (saved && saved.filters) {
        const sameAsUrl =
          !urlRedo &&
          !urlLos &&
          (!hasExplicitUrlFilter ||
            (saved.filters.chapter === urlChapter &&
              saved.filters.sourceExam === urlSourceExam &&
              saved.filters.loFilter === urlLo &&
              saved.filters.search === urlSearch));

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
  }, [searchParams, hasExplicitUrlFilter, urlChapter, urlSourceExam, urlLo, urlLos, urlSection, urlRedo, urlSearch]);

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
    if (losFilter) params.set("los", losFilter);
    else if (loFilter) params.set("lo", loFilter);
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
        setRawQuestions(list);
        setTotal(res.total);

        if (pendingRedoRef.current && list.length > 0) {
          pendingRedoRef.current = false;
          const resetIds = new Set(list.map((q) => q.id));
          setSelectedMap((prev) => {
            const next = { ...prev };
            for (const id of resetIds) delete next[id];
            return next;
          });
          setRevealedMap((prev) => {
            const next = { ...prev };
            for (const id of resetIds) delete next[id];
            return next;
          });
          setStatusFilter("all");
          setIdx(0);
          syncUrlFilters({ chapter, sourceExam, loFilter, losFilter, sectionLabel });
          return;
        }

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
  }, [stateRestored, chapter, sourceExam, loFilter, losFilter, sectionLabel, kLevel, search, shuffle, syncUrlFilters]);

  const questions = useMemo(() => {
    if (statusFilter === "unanswered") {
      return rawQuestions.filter((q) => !revealedMap[q.id]);
    }
    if (statusFilter === "answered") {
      return rawQuestions.filter((q) => Boolean(revealedMap[q.id]));
    }
    if (statusFilter === "wrong") {
      return rawQuestions.filter((q) => revealedMap[q.id] && !revealedMap[q.id].revealedOnly && !revealedMap[q.id].isCorrect);
    }
    return rawQuestions;
  }, [rawQuestions, revealedMap, statusFilter]);

  useEffect(() => {
    if (idx > 0 && idx >= questions.length) {
      setIdx(Math.max(0, questions.length - 1));
    }
  }, [idx, questions.length]);

  useEffect(() => {
    fetchQuestions();
    window.addEventListener("istqb-auth-changed", fetchQuestions);
    return () => window.removeEventListener("istqb-auth-changed", fetchQuestions);
  }, [fetchQuestions]);

  // Persist practice state to localStorage + MongoDB whenever user progresses or answers
  useEffect(() => {
    if (!stateRestored || loading || rawQuestions.length === 0) return;
    const payload: SavedPracticeState = {
      filters: { chapter, sourceExam, loFilter, kLevel, search, shuffle },
      idx,
      questionIds: rawQuestions.map((q) => q.id),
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
  }, [stateRestored, loading, rawQuestions, chapter, sourceExam, loFilter, kLevel, search, shuffle, idx, selectedMap, revealedMap, sessionStats]);

  const markItemsCompleted = useCallback(
    (ids: string[]) => {
      const clean = [...new Set(ids.filter(Boolean))];
      if (clean.length === 0) return;
      setCompletedItems((prev) => {
        const next = [...new Set([...prev, ...clean])];
        if (typeof window !== "undefined") {
          try {
            localStorage.setItem("istqb_theory_done", JSON.stringify(next));
          } catch {
            // ignore
          }
        }
        return next;
      });
      if (getAuthToken()) {
        apiFetch("/api/theory/progress", {
          method: "POST",
          body: JSON.stringify({ itemIds: clean, completed: true }),
        }).catch(() => {});
      }
    },
    []
  );

  const current = questions[idx];

  const handleSelectChange = (next: string[]) => {
    if (!current || revealedMap[current.id]) return;
    setSelectedMap((prev) => ({ ...prev, [current.id]: next }));
  };

  const handleRedoQuestion = useCallback((qId: string) => {
    setSelectedMap((prev) => {
      const next = { ...prev };
      delete next[qId];
      return next;
    });
    setRevealedMap((prev) => {
      const old = prev[qId];
      if (old && !old.revealedOnly) {
        setSessionStats((st) => ({
          correct: old.isCorrect ? Math.max(0, st.correct - 1) : st.correct,
          wrong: !old.isCorrect ? Math.max(0, st.wrong - 1) : st.wrong,
        }));
      }
      const next = { ...prev };
      delete next[qId];
      return next;
    });
  }, []);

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
      const nextRevealed = { ...revealedMap, [current.id]: res };
      setRevealedMap(nextRevealed);
      setSessionStats((st) => ({
        correct: st.correct + (res.isCorrect ? 1 : 0),
        wrong: st.wrong + (res.isCorrect ? 0 : 1),
      }));

      // Auto-sync LO & Theory Section completion when all questions of an LO are answered
      const qLo = current.learning_objective;
      if (qLo) {
        const metaLoCount = meta?.los?.find((x) => x.lo === qLo)?.count || 0;
        const loadedForLo = rawQuestions.filter((q) => q.learning_objective === qLo);
        const answeredInLoaded = loadedForLo.filter((q) => Boolean(nextRevealed[q.id])).length;

        setLoQuestionProgress((prev) => {
          const prevSt = prev[qLo] || { total: metaLoCount || loadedForLo.length, answered: 0, correct: 0 };
          const nextAns = Math.max(prevSt.answered + 1, answeredInLoaded);
          const nextTotal = metaLoCount || prevSt.total || loadedForLo.length;
          const nextMap = {
            ...prev,
            [qLo]: {
              total: nextTotal,
              answered: Math.min(nextAns, nextTotal),
              correct: prevSt.correct + (res.isCorrect ? 1 : 0),
            },
          };

          if (nextTotal > 0 && nextAns >= nextTotal) {
            const doneIds = [qLo];
            for (const ch of theoryChapters) {
              for (const sec of ch.sections) {
                if (!sec.learning_objectives.includes(qLo)) continue;
                const secLosWithQs = sec.learning_objectives.filter(
                  (l) => (meta?.los?.find((m) => m.lo === l)?.count || nextMap[l]?.total || 0) > 0
                );
                const allSecLosDone =
                  secLosWithQs.length > 0 &&
                  secLosWithQs.every((l) => {
                    if (l === qLo) return true;
                    const st = nextMap[l];
                    return completedItems.includes(l) || Boolean(st && st.total > 0 && st.answered >= st.total);
                  });
                if (allSecLosDone) doneIds.push(sec.section);
              }
            }
            markItemsCompleted(doneIds);
          }

          return nextMap;
        });
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Không thể kiểm tra đáp án.");
    } finally {
      setRevealingId(null);
    }
  }, [current, revealedMap, selectedMap, meta, rawQuestions, theoryChapters, completedItems, markItemsCompleted]);

  const handleRevealAllAnswers = useCallback(async () => {
    const unrevealedIds = questions.filter((q) => !revealedMap[q.id]).map((q) => q.id);
    if (unrevealedIds.length === 0) return;

    setRevealingAll(true);
    try {
      const res = await apiFetch<{
        answers: Record<
          string,
          {
            correct_answers: string[];
            explanation?: string | null;
            explanation_vi?: string | null;
            explanation_images?: string[];
          }
        >;
      }>("/api/practice/reveal-all", {
        method: "POST",
        body: JSON.stringify({ questionIds: unrevealedIds }),
      });

      if (statusFilter === "unanswered") {
        setStatusFilter("all");
      }
      setRevealedMap((prev) => {
        const next = { ...prev };
        for (const id of unrevealedIds) {
          const ans = res.answers?.[id];
          if (!ans || next[id]) continue;
          const picked = selectedMap[id] || [];
          const hasPicked = picked.length > 0;
          const s = [...new Set(picked.map((x) => x.toLowerCase()))].sort();
          const c = [...new Set((ans.correct_answers || []).map((x) => x.toLowerCase()))].sort();
          const isCorrect = hasPicked && s.length === c.length && s.every((v, i) => v === c[i]);
          next[id] = {
            isCorrect,
            revealedOnly: true,
            correct_answers: ans.correct_answers,
            explanation: ans.explanation,
            explanation_vi: ans.explanation_vi,
            explanation_images: ans.explanation_images,
          };
        }
        return next;
      });
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Không thể tải tất cả đáp án.");
    } finally {
      setRevealingAll(false);
    }
  }, [questions, revealedMap, selectedMap, statusFilter]);

  const handleHideRevealedOnly = useCallback(() => {
    const visibleIds = new Set(questions.map((q) => q.id));
    setRevealedMap((prev) => {
      const next = { ...prev };
      for (const id of visibleIds) {
        if (next[id]?.revealedOnly) {
          delete next[id];
        }
      }
      return next;
    });
  }, [questions]);

  const handleResetCurrentPart = useCallback(() => {
    const qIds = new Set(rawQuestions.map((q) => q.id));
    if (qIds.size === 0) return;
    setStatusFilter("all");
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
  }, [rawQuestions]);

  const handleResetSession = () => {
    const isFiltered = Boolean(loFilter || losFilter || chapter || sourceExam || kLevel || search.trim());
    if (isFiltered) {
      if (
        !window.confirm(
          `Bạn muốn xóa kết quả đã chọn của ${rawQuestions.length} câu trong mục đang lọc để làm lại từ câu 1?`
        )
      ) {
        return;
      }
      handleResetCurrentPart();
      return;
    }

    if (!window.confirm("Bạn muốn xóa toàn bộ tiến độ luyện tập 604 câu để làm lại từ câu 1?")) return;
    setStatusFilter("all");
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
      if (markCurrentComplete && loFilter) {
        markItemsCompleted([loFilter]);
      }
      restoreIdxRef.current = null;
      savedOrderRef.current = [];
      setChapter("");
      setSourceExam("");
      setLosFilter("");
      setSectionLabel("");
      setSearch("");
      setStatusFilter("all");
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
    [loFilter, theoryLo, syncUrlFilters, markItemsCompleted]
  );

  const handleSwitchPart = useCallback(
    (target: PartTarget, markCurrentComplete = false) => {
      if (target.type === "lo") {
        handleSwitchLo(target.value, markCurrentComplete);
        return;
      }
      restoreIdxRef.current = null;
      savedOrderRef.current = [];
      setLosFilter("");
      setSectionLabel("");
      setStatusFilter("all");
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

  const partAnsweredCount = rawQuestions.filter((q) => Boolean(revealedMap[q.id])).length;
  const partCorrectCount = rawQuestions.filter((q) => revealedMap[q.id]?.isCorrect).length;
  const partWrongCount = rawQuestions.filter(
    (q) => revealedMap[q.id] && !revealedMap[q.id].revealedOnly && !revealedMap[q.id].isCorrect
  ).length;
  const unrevealedVisibleCount = questions.filter((q) => !revealedMap[q.id]).length;
  const revealedOnlyVisibleCount = questions.filter((q) => Boolean(revealedMap[q.id]?.revealedOnly)).length;
  const partUnansweredCount = rawQuestions.length - partAnsweredCount;
  const showPartCompletionBanner =
    rawQuestions.length > 0 &&
    (partAnsweredCount === rawQuestions.length ||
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

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold dark:border-slate-800 dark:bg-slate-900">
              <span className="text-emerald-600">Đúng: {sessionStats.correct}</span>
              <span className="text-slate-300">|</span>
              <span className="text-rose-600">Sai: {sessionStats.wrong}</span>
            </div>
            {questions.length > 0 && unrevealedVisibleCount > 0 && (
              <button
                type="button"
                disabled={revealingAll}
                onClick={handleRevealAllAnswers}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-50 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-950/70"
                title={`Hiện đáp án của ${unrevealedVisibleCount} câu chưa mở`}
              >
                <Eye className="h-3.5 w-3.5" />
                {revealingAll ? "Đang mở đáp án..." : "Hiện tất cả đáp án"}
              </button>
            )}
            {questions.length > 0 && unrevealedVisibleCount === 0 && revealedOnlyVisibleCount > 0 && (
              <button
                type="button"
                onClick={handleHideRevealedOnly}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                title="Ẩn các đáp án đã mở nhanh"
              >
                <EyeOff className="h-3.5 w-3.5" /> Ẩn đáp án đã mở
              </button>
            )}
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
                setLosFilter("");
                setSectionLabel("");
                setStatusFilter("all");
                syncUrlFilters({ chapter: nextChapter, sourceExam });
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="">Tất cả 6 Chương</option>
              {meta?.chapters.map((c) => {
                const chTheory = theoryChapters.find((t) => t.chapter === c.chapter);
                const chAllSecDone =
                  chTheory &&
                  chTheory.sections.length > 0 &&
                  chTheory.sections.every((s) => completedItems.includes(s.section));
                return (
                  <option key={c.chapter} value={c.chapter}>
                    {chAllSecDone ? "✓ " : ""}
                    {c.chapter} ({c.count} câu)
                  </option>
                );
              })}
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
                  setLosFilter("");
                  setSectionLabel("");
                  setStatusFilter("all");
                  syncUrlFilters({ chapter, sourceExam });
                }
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="">Tất cả mục (LO)</option>
              {selectableLos.map((l) => {
                const st = loQuestionProgress[l.lo];
                const isDone =
                  completedItems.includes(l.lo) ||
                  Boolean(st && st.total > 0 && st.answered >= st.total);
                const progSuffix =
                  st && st.answered > 0 && st.answered < l.count
                    ? ` · đã làm ${st.answered}/${l.count}`
                    : isDone
                    ? ` · Hoàn thành`
                    : "";
                return (
                  <option key={l.lo} value={l.lo}>
                    {isDone ? "✓ " : ""}
                    {l.lo} ({l.count} câu{progSuffix})
                  </option>
                );
              })}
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

          {/* Answer Status Quick Filter + Redo Current Set */}
          {rawQuestions.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-slate-500">Trạng thái câu:</span>
                {(
                  [
                    ["all", `Tất cả (${rawQuestions.length})`],
                    ["unanswered", `Chưa làm (${partUnansweredCount})`],
                    ["answered", `Đã làm (${partAnsweredCount})`],
                    ["wrong", `Làm sai (${partWrongCount})`],
                  ] as const
                ).map(([mode, label]) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setStatusFilter(mode);
                      setIdx(0);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                      statusFilter === mode
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {unrevealedVisibleCount > 0 && (
                  <button
                    type="button"
                    disabled={revealingAll}
                    onClick={handleRevealAllAnswers}
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white disabled:opacity-50 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                  >
                    <Eye className="h-3 w-3" />
                    {revealingAll ? "Đang mở đáp án..." : `Hiện tất cả đáp án (${unrevealedVisibleCount})`}
                  </button>
                )}
                {unrevealedVisibleCount === 0 && revealedOnlyVisibleCount > 0 && (
                  <button
                    type="button"
                    onClick={handleHideRevealedOnly}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <EyeOff className="h-3 w-3" /> Ẩn đáp án đã mở
                  </button>
                )}
                {partAnsweredCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetCurrentPart}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 transition hover:bg-amber-500 hover:text-white dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-300"
                  >
                    <RotateCcw className="h-3 w-3" /> Làm lại mục đang chọn ({partAnsweredCount} câu)
                  </button>
                )}
              </div>
            </div>
          )}

          {(partNav.currentLabel || loFilter || losFilter) && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-100 bg-indigo-50/60 px-3 py-2 text-xs dark:border-indigo-900/50 dark:bg-indigo-950/30">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                  Phần hiện tại:{" "}
                  {sectionLabel
                    ? `${chapter ? `${chapter} · ` : ""}Mục ${sectionLabel}`
                    : partNav.currentLabel || loFilter || losFilter}
                </span>
                {rawQuestions.length > 0 && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      partAnsweredCount >= rawQuestions.length
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300"
                        : "bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {partAnsweredCount >= rawQuestions.length && <CheckCircle2 className="h-3 w-3" />}
                    {partAnsweredCount >= rawQuestions.length
                      ? `Đã hoàn thành ${partAnsweredCount}/${rawQuestions.length}`
                      : `Đã trả lời ${partAnsweredCount}/${rawQuestions.length}`}
                  </span>
                )}
                {(loFilter || losFilter) && (
                  <button
                    type="button"
                    onClick={() => {
                      restoreIdxRef.current = null;
                      setLoFilter("");
                      setLosFilter("");
                      setSectionLabel("");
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
              onRedoQuestion={() => handleRedoQuestion(current.id)}
              disabled={Boolean(revealedMap[current.id])}
            />

            {showPartCompletionBanner && (partNav.nextPart || partNav.prevPart || partNav.currentLabel || sectionLabel) && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 dark:border-emerald-800/60 dark:bg-emerald-950/30">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    {partAnsweredCount === rawQuestions.length
                      ? `Đã hoàn thành ${sectionLabel ? `mục ${sectionLabel}` : partNav.currentLabel || "bộ câu hỏi hiện tại"}!`
                      : `Bạn đã tới câu cuối của ${sectionLabel ? `mục ${sectionLabel}` : partNav.currentLabel || "phần này"}`}
                  </div>
                  <p className="text-xs text-emerald-700 dark:text-emerald-400">
                    Đã kiểm tra {partAnsweredCount}/{rawQuestions.length} câu · Đúng {partCorrectCount}/{partAnsweredCount || 0} câu.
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
