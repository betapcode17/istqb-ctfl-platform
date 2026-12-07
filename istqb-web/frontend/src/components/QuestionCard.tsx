"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  XCircle,
  Flag,
  Highlighter,
  RotateCcw,
  ZoomIn,
  X,
  StickyNote,
  Languages,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { QuestionItem, TheoryChapter } from "@/types/istqb";
import { highlightTheoryTerms, highlightTrapWords } from "@/lib/highlight";
import {
  buildHighlightContextFromQuestion,
  fetchAllTheoryChapters,
  getCachedTheoryChapters,
  resolveQuestionTheory,
  TheoryHighlightContext,
} from "@/lib/theoryMatch";

interface TranslatedPayload {
  question_vi: string | null;
  options_vi: { key: string; text: string }[];
  explanation_vi: string | null;
}

const translationCache = new Map<string, TranslatedPayload>();

interface QuestionCardProps {
  question: QuestionItem;
  indexLabel?: string;
  selected: string[];
  onChangeSelected: (next: string[]) => void;
  revealResult: boolean;
  onRevealAnswer?: () => void;
  revealing?: boolean;
  correctAnswers?: string[];
  explanation?: string | null;
  explanationVi?: string | null;
  explanationImages?: string[];
  flagged?: boolean;
  onToggleFlag?: () => void;
  bookmarked?: boolean;
  onToggleBookmark?: () => void;
  note?: string;
  onSaveNote?: (note: string) => Promise<void> | void;
  onOpenTheory?: (lo: string, ctx?: TheoryHighlightContext) => void;
  onRedoQuestion?: () => void;
  disabled?: boolean;
}

export function QuestionCard({
  question,
  indexLabel,
  selected,
  onChangeSelected,
  revealResult,
  onRevealAnswer,
  revealing = false,
  correctAnswers,
  explanation,
  explanationVi,
  explanationImages,
  flagged,
  onToggleFlag,
  bookmarked,
  onToggleBookmark,
  note = "",
  onSaveNote,
  onOpenTheory,
  onRedoQuestion,
  disabled = false,
}: QuestionCardProps) {
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);
  const [explLang, setExplLang] = useState<"vi" | "en">(
    (explanationVi ?? question.explanation_vi) ? "vi" : "en"
  );
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [draftNote, setDraftNote] = useState(note);
  const [noteStatus, setNoteStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [theoryChapters, setTheoryChapters] = useState<TheoryChapter[] | null>(() =>
    getCachedTheoryChapters()
  );
  const [fullViMode, setFullViMode] = useState<"off" | "vi" | "bilingual">("off");
  const [translated, setTranslated] = useState<TranslatedPayload | null>(() =>
    translationCache.get(question.id) || null
  );
  const [translating, setTranslating] = useState(false);
  const [translateErr, setTranslateErr] = useState<string | null>(null);

  // Sync note and language preference when navigating across questions
  useEffect(() => {
    setDraftNote(note);
    setNoteModalOpen(false);
    setNoteStatus("idle");
    setFullViMode("off");
    setTranslated(translationCache.get(question.id) || null);
    setTranslateErr(null);
  }, [question.id, note]);

  useEffect(() => {
    if (!onOpenTheory || theoryChapters) return;
    let active = true;
    fetchAllTheoryChapters()
      .then((chs) => {
        if (active) setTheoryChapters(chs);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [onOpenTheory, theoryChapters]);

  useEffect(() => {
    const hasVi = Boolean(explanationVi ?? question.explanation_vi);
    setExplLang(hasVi ? "vi" : "en");
  }, [question.id, explanationVi, question.explanation_vi]);

  useEffect(() => {
    if (!zoomSrc && !noteModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomSrc(null);
        setNoteModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomSrc, noteModalOpen]);

  const isMulti = (question.select_count || 1) > 1;
  const effCorrect = correctAnswers || question.correct_answers || [];
  const effExplVi = translated?.explanation_vi ?? explanationVi ?? question.explanation_vi;
  const effExplEn = explanation ?? question.explanation;
  const effExplImgs = explanationImages ?? question.explanation_images ?? [];

  const handleTranslateFull = async (targetMode: "vi" | "bilingual" = "vi") => {
    if (translated) {
      setFullViMode(targetMode);
      return;
    }
    setTranslating(true);
    setTranslateErr(null);
    try {
      const res = await apiFetch<TranslatedPayload>("/api/practice/translate", {
        method: "POST",
        body: JSON.stringify({ questionId: question.id }),
      });
      translationCache.set(question.id, res);
      setTranslated(res);
      setFullViMode(targetMode);
    } catch (err: unknown) {
      setTranslateErr(err instanceof Error ? err.message : "Không thể dịch câu hỏi sang Tiếng Việt.");
    } finally {
      setTranslating(false);
    }
  };

  const highlightCtx = useMemo(
    () =>
      buildHighlightContextFromQuestion(question, {
        revealResult,
        correctAnswers: effCorrect,
        explanation: effExplEn,
        explanationVi: effExplVi,
      }),
    [question, revealResult, effCorrect, effExplEn, effExplVi]
  );

  const resolvedTheory = useMemo(() => {
    if (!revealResult || !onOpenTheory || !theoryChapters) return null;
    return resolveQuestionTheory(highlightCtx, theoryChapters);
  }, [revealResult, onOpenTheory, theoryChapters, highlightCtx]);

  const handleSelect = (key: string) => {
    if (disabled) return;
    // Ignore click if user was dragging to highlight/copy option text
    const selText = typeof window !== "undefined" ? window.getSelection()?.toString().trim() : "";
    if (selText && selText.length > 0) return;

    if (isMulti) {
      if (selected.includes(key)) {
        onChangeSelected(selected.filter((k) => k !== key));
      } else {
        onChangeSelected([...selected, key]);
      }
    } else {
      onChangeSelected([key]);
    }
  };

  const handleNoteSubmit = async () => {
    if (!onSaveNote) return;
    setNoteStatus("saving");
    try {
      await onSaveNote(draftNote);
      setNoteStatus("saved");
      setTimeout(() => setNoteStatus((s) => (s === "saved" ? "idle" : s)), 2500);
    } catch {
      setNoteStatus("error");
    }
  };

  const isUserCorrect =
    revealResult &&
    effCorrect.length > 0 &&
    selected.length === effCorrect.length &&
    [...selected].sort().every((v, i) => v === [...effCorrect].sort()[i]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      {/* Header metadata bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          {indexLabel && (
            <span className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white">
              {indexLabel}
            </span>
          )}
          {question.chapter && (
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {question.chapter}
            </span>
          )}
          {question.learning_objective && (
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
              {question.learning_objective}
            </span>
          )}
          {question.k_level && (
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              {question.k_level}
            </span>
          )}
          {isMulti && (
            <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
              Chọn {question.select_count} đáp án
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {revealResult && onRedoQuestion && (
            <button
              type="button"
              onClick={onRedoQuestion}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 transition hover:bg-amber-500 hover:text-white dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-300"
              title="Xóa lựa chọn đã chấm để làm lại câu hỏi này"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại câu này
            </button>
          )}
          {onToggleFlag && (
            <button
              type="button"
              onClick={onToggleFlag}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                flagged
                  ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                  : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              }`}
              title="Cắm cờ xem lại (Phím F)"
            >
              <Flag className="h-3.5 w-3.5" />
              {flagged ? "Đã cắm cờ" : "Cắm cờ"}
            </button>
          )}
          {onToggleBookmark && (
            <button
              type="button"
              onClick={onToggleBookmark}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                bookmarked
                  ? "bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300"
                  : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              }`}
              title="Lưu câu hỏi quan trọng"
            >
              <Bookmark className="h-3.5 w-3.5" />
              {bookmarked ? "Đã lưu" : "Lưu"}
            </button>
          )}
        </div>
      </div>

      {/* Theory reference locator bar (only shown after revealing answer) */}
      {revealResult && onOpenTheory && (resolvedTheory || question.learning_objective) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3 py-2 text-xs dark:border-amber-800/50 dark:bg-amber-950/25">
          <div className="flex flex-wrap items-center gap-1.5 text-slate-700 dark:text-slate-200">
            <BookOpen className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
            <span className="font-semibold text-amber-900 dark:text-amber-300">Thuộc lý thuyết:</span>
            {resolvedTheory ? (
              <>
                <span className="font-medium">
                  {resolvedTheory.section.title_vi || resolvedTheory.section.title}
                </span>
                {resolvedTheory.loItem && (
                  <span className="text-slate-600 dark:text-slate-300">
                    · <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-300">{resolvedTheory.loItem.code}</span>{" "}
                    ({resolvedTheory.loItem.vi})
                  </span>
                )}
              </>
            ) : (
              <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-300">
                {question.learning_objective}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenTheory(
                resolvedTheory?.effectiveLo || question.learning_objective || "",
                highlightCtx
              )
            }
            className="inline-flex items-center gap-1 rounded-lg bg-amber-400/90 px-2.5 py-1 text-[11px] font-bold text-slate-950 transition hover:bg-amber-400 dark:bg-amber-500/80 dark:text-slate-950"
          >
            <Highlighter className="h-3 w-3" />
            Xem & bôi vàng lý thuyết
          </button>
        </div>
      )}

      {/* Question stem */}
      <div className="select-text space-y-2">
        {fullViMode !== "vi" && (
          <div className="whitespace-pre-line text-[15px] leading-relaxed font-medium text-slate-900 sm:text-base dark:text-slate-100">
            {highlightTrapWords(question.question)}
          </div>
        )}
        {revealResult && fullViMode !== "off" && translated?.question_vi && (
          <div
            className={
              fullViMode === "bilingual"
                ? "whitespace-pre-line rounded-xl border border-indigo-100 bg-indigo-50/60 p-3 text-sm leading-relaxed font-medium text-indigo-950 dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-indigo-100"
                : "whitespace-pre-line text-[15px] leading-relaxed font-medium text-slate-900 sm:text-base dark:text-slate-100"
            }
          >
            {fullViMode === "bilingual" && (
              <span className="mb-1 block text-[10px] font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                Tiếng Việt
              </span>
            )}
            {translated.question_vi}
          </div>
        )}
      </div>

      {/* Structured Tables */}
      {question.tables && question.tables.length > 0 && (
        <div className="mt-4 space-y-3 overflow-x-auto">
          {question.tables.map((tbl, tIdx) => (
            <table
              key={tIdx}
              className="w-full min-w-[420px] border-collapse overflow-hidden rounded-lg border border-slate-200 text-left text-xs sm:text-sm dark:border-slate-700"
            >
              <tbody>
                {tbl.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={
                      rIdx === 0
                        ? "bg-slate-100 font-semibold text-slate-900 dark:bg-slate-800 dark:text-white"
                        : "border-t border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    }
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className="border-r border-slate-200 px-3 py-2 last:border-r-0 dark:border-slate-700"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      )}

      {/* Embedded Question Images */}
      {question.images && question.images.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {question.images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setZoomSrc(`/${img}`)}
              className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-2 transition hover:border-indigo-400 dark:border-slate-700"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/${img}`}
                alt={`Hình minh họa ${idx + 1}`}
                className="max-h-72 w-auto rounded object-contain"
              />
              <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-slate-900/75 px-2 py-1 text-[11px] text-white opacity-0 transition group-hover:opacity-100">
                <ZoomIn className="h-3 w-3" /> Phóng to
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Options list (allows highlighting/copying text without accidentally clicking the option) */}
      <div className="mt-5 space-y-2.5">
        {question.options.map((opt) => {
          const isPicked = selected.includes(opt.key);
          const isRight = effCorrect.includes(opt.key);

          let cardCls =
            "border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/30";
          if (revealResult) {
            if (isRight) {
              cardCls =
                "border-emerald-500 bg-emerald-50/80 ring-1 ring-emerald-500/30 dark:border-emerald-500/70 dark:bg-emerald-950/40";
            } else if (isPicked && !isRight) {
              cardCls =
                "border-rose-500 bg-rose-50/80 ring-1 ring-rose-500/30 dark:border-rose-500/70 dark:bg-rose-950/40";
            } else {
              cardCls =
                "border-slate-200 bg-slate-50/50 opacity-75 dark:border-slate-800 dark:bg-slate-900/50";
            }
          } else if (isPicked) {
            cardCls =
              "border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600/30 dark:border-indigo-500 dark:bg-indigo-950/50";
          }

          return (
            <div
              key={opt.key}
              role="button"
              tabIndex={disabled ? -1 : 0}
              onClick={() => handleSelect(opt.key)}
              onKeyDown={(e) => {
                if (!disabled && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  handleSelect(opt.key);
                }
              }}
              aria-disabled={disabled}
              className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                disabled ? "cursor-default" : "cursor-pointer"
              } ${cardCls}`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-xs font-bold uppercase ${
                  isMulti ? "rounded-md" : "rounded-full"
                } ${
                  revealResult && isRight
                    ? "bg-emerald-600 text-white"
                    : revealResult && isPicked && !isRight
                    ? "bg-rose-600 text-white"
                    : isPicked
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300"
                }`}
              >
                {opt.key}
              </span>
              <div className="select-text flex-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {(() => {
                  const optVi =
                    revealResult && fullViMode !== "off"
                      ? translated?.options_vi?.find((o) => o.key === opt.key)?.text
                      : undefined;
                  if (fullViMode === "vi" && optVi) {
                    return <span>{optVi}</span>;
                  }
                  if (fullViMode === "bilingual" && optVi) {
                    return (
                      <div className="space-y-1">
                        {opt.text && <div>{opt.text}</div>}
                        <div className="text-xs font-medium text-indigo-700 dark:text-indigo-300">
                          {optVi}
                        </div>
                      </div>
                    );
                  }
                  return opt.text ? <span>{opt.text}</span> : null;
                })()}
                {opt.image && (
                  <div className="mt-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/${opt.image}`}
                      alt={`Lựa chọn ${opt.key}`}
                      className="max-h-40 rounded border border-slate-200 bg-white p-1"
                    />
                  </div>
                )}
              </div>
              {revealResult && isRight && (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              )}
              {revealResult && isPicked && !isRight && (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              )}
            </div>
          );
        })}
      </div>

      {/* Explicit Reveal Answer Button (Practice / Mistakes drill mode) */}
      {!revealResult && onRevealAnswer && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-slate-500">
            {selected.length === 0
              ? "Chọn đáp án rồi bấm Xem đáp án."
              : `Đã chọn: ${selected.map((s) => s.toUpperCase()).join(", ")}`}
          </span>
          <button
            type="button"
            disabled={selected.length === 0 || revealing}
            onClick={onRevealAnswer}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <CheckCircle2 className="h-4 w-4" />
            {revealing ? "Đang kiểm tra..." : "Xem đáp án"}
          </button>
        </div>
      )}

      {/* Explanation Panel (ONLY rendered after clicking Xem đáp án or submitting exam) */}
      {revealResult && (() => {
        const hasSelection = selected.length > 0;
        const showPositiveBanner = isUserCorrect || !hasSelection;
        return (
        <div
          className={`mt-5 rounded-xl border p-4 ${
            showPositiveBanner
              ? "border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/60 dark:bg-emerald-950/20"
              : "border-rose-200 bg-rose-50/50 dark:border-rose-900/60 dark:bg-rose-950/20"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {showPositiveBanner ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              ) : (
                <XCircle className="h-5 w-5 text-rose-600" />
              )}
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {hasSelection ? (isUserCorrect ? "Chính xác! · " : "Chưa chính xác · ") : ""}
                Đáp án đúng:{" "}
                <span className="uppercase text-emerald-700 dark:text-emerald-400">
                  {effCorrect.join(", ")}
                </span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onRedoQuestion && (
                <button
                  type="button"
                  onClick={onRedoQuestion}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-50 dark:border-amber-700 dark:bg-slate-800 dark:text-amber-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Chọn làm lại câu
                </button>
              )}
              {fullViMode === "off" ? (
                <button
                  type="button"
                  disabled={translating}
                  onClick={() => handleTranslateFull("vi")}
                  className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 disabled:opacity-50 dark:border-indigo-800 dark:bg-slate-800 dark:text-indigo-300"
                >
                  <Languages className="h-3.5 w-3.5" />
                  {translating ? "Đang dịch..." : "Dịch câu hỏi & đáp án VI"}
                </button>
              ) : (
                <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 text-[11px] font-semibold dark:border-slate-700 dark:bg-slate-800">
                  {(
                    [
                      ["vi", "Tiếng Việt"],
                      ["bilingual", "Song ngữ"],
                      ["off", "Gốc EN"],
                    ] as const
                  ).map(([m, label]) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setFullViMode(m)}
                      className={`rounded-md px-2 py-0.5 transition ${
                        fullViMode === m
                          ? "bg-indigo-600 text-white"
                          : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}

              {fullViMode === "off" && effExplVi && effExplEn && (
                <button
                  type="button"
                  onClick={() => setExplLang(explLang === "vi" ? "en" : "vi")}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Languages className="h-3.5 w-3.5" />
                  {explLang === "vi" ? "Xem giải thích EN" : "Xem giải thích VI"}
                </button>
              )}
              {onOpenTheory && (resolvedTheory?.effectiveLo || question.learning_objective) && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenTheory(
                      resolvedTheory?.effectiveLo || question.learning_objective || "",
                      highlightCtx
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-indigo-700"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Lý thuyết {resolvedTheory?.effectiveLo || question.learning_objective}
                </button>
              )}
            </div>
          </div>

          {translateErr && (
            <p className="mt-2 text-xs font-medium text-rose-600">{translateErr}</p>
          )}

          {fullViMode === "bilingual" ? (
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed">
              {effExplVi && (
                <div className="whitespace-pre-line rounded-lg border border-indigo-100 bg-white/80 p-3 text-slate-800 dark:border-indigo-900/50 dark:bg-slate-900/60 dark:text-slate-100">
                  <span className="mb-1 block text-[10px] font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                    Giải thích Tiếng Việt
                  </span>
                  {effExplVi}
                </div>
              )}
              {effExplEn && (
                <div className="whitespace-pre-line text-slate-600 dark:text-slate-300">
                  <span className="mb-1 block text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                    Original English Explanation
                  </span>
                  {effExplEn}
                </div>
              )}
            </div>
          ) : (
            <div className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {((fullViMode === "vi" || explLang === "vi") && effExplVi) ||
                effExplEn ||
                effExplVi ||
                "Chưa có giải thích chi tiết cho câu hỏi này."}
            </div>
          )}

          {question.knowledge && (
            <p className="mt-2.5 text-xs font-medium text-indigo-700 dark:text-indigo-300">
              Kiến thức: {question.knowledge}
            </p>
          )}

          {resolvedTheory && resolvedTheory.excerpts.length > 0 && (
            <div className="mt-3 rounded-xl border-l-4 border-amber-400 bg-yellow-50/90 p-3.5 dark:border-amber-500 dark:bg-yellow-950/25">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-200">
                  <Highlighter className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                  Kiến thức tương ứng trong Tập lý thuyết ·{" "}
                  <span>{resolvedTheory.section.title_vi || resolvedTheory.section.title}</span>
                </div>
                {onOpenTheory && (
                  <button
                    type="button"
                    onClick={() => onOpenTheory(resolvedTheory.effectiveLo, highlightCtx)}
                    className="text-[11px] font-bold text-amber-800 underline hover:text-amber-950 dark:text-amber-300"
                  >
                    Mở đoạn bôi vàng trong Lý thuyết →
                  </button>
                )}
              </div>

              <div className="space-y-2.5">
                {resolvedTheory.excerpts.slice(0, 2).map((ex, eIdx) => (
                  <div
                    key={`${ex.blockIndex}-${ex.itemIndex}-${eIdx}`}
                    className="rounded-lg border border-amber-200/80 bg-white/90 p-2.5 text-xs leading-relaxed dark:border-amber-800/50 dark:bg-slate-900/70"
                  >
                    {ex.headingVi && (
                      <div className="mb-1 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                        {ex.headingVi}
                      </div>
                    )}
                    {ex.vi && (
                      <p className="text-slate-800 dark:text-slate-100">
                        <span className="mr-1 font-semibold text-amber-700 dark:text-amber-400">[VI]</span>
                        {highlightTheoryTerms(ex.vi, resolvedTheory.highlightTerms)}
                      </p>
                    )}
                    {ex.en && (
                      <p className="mt-1 text-slate-600 dark:text-slate-300">
                        <span className="mr-1 font-semibold text-slate-500">[EN]</span>
                        {highlightTheoryTerms(ex.en, resolvedTheory.highlightTerms)}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {effExplImgs.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {effExplImgs.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setZoomSrc(`/${img}`)}
                  className="rounded-lg border border-slate-200 bg-white p-1.5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/${img}`} alt="Ảnh giải thích" className="max-h-56 w-auto object-contain" />
                </button>
              ))}
            </div>
          )}

          {onSaveNote && (
            <div className="mt-3 border-t border-slate-200/70 pt-3 dark:border-slate-700/70">
              {draftNote.trim() ? (
                <button
                  type="button"
                  onClick={() => {
                    setNoteStatus("idle");
                    setNoteModalOpen(true);
                  }}
                  className="group flex w-full items-start justify-between gap-3 rounded-xl border border-amber-200/90 bg-amber-50/70 p-3 text-left transition hover:border-amber-400 hover:bg-amber-50 dark:border-amber-800/60 dark:bg-amber-950/25 dark:hover:border-amber-600"
                  title="Bấm để mở popup xem & chỉnh sửa toàn bộ ghi chú"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                      <StickyNote className="h-3.5 w-3.5 shrink-0" />
                      Ghi chú cá nhân
                      {noteStatus === "saved" && (
                        <span className="ml-1 text-emerald-600 dark:text-emerald-400">· Đã lưu ✓</span>
                      )}
                    </div>
                    <p className="line-clamp-2 whitespace-pre-line text-xs leading-relaxed text-slate-800 dark:text-slate-100">
                      {draftNote}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-900 group-hover:bg-amber-500 group-hover:text-white dark:border-amber-700 dark:bg-slate-800 dark:text-amber-200">
                    Mở ghi chú
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setNoteStatus("idle");
                    setNoteModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-indigo-400 hover:bg-indigo-50/50 hover:text-indigo-700 dark:border-slate-700 dark:text-slate-400 dark:hover:border-indigo-600 dark:hover:text-indigo-300"
                >
                  <StickyNote className="h-3.5 w-3.5" /> Thêm ghi chú cá nhân để nhớ lâu
                </button>
              )}
            </div>
          )}
        </div>
        );
      })()}

      {/* Footer source info */}
      <div className="mt-4 flex items-center justify-between text-[11px] text-slate-400">
        <span>
          Nguồn: {question.source_label} · Câu #{question.question_number}
        </span>
        <span className="font-mono">{question.id}</span>
      </div>

      {/* Note Popup Modal */}
      {noteModalOpen && onSaveNote && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setNoteModalOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                  <StickyNote className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Ghi chú cá nhân
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    {question.id}
                    {question.learning_objective ? ` · ${question.learning_objective}` : ""}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setNoteModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
                aria-label="Đóng ghi chú"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2">
              <textarea
                rows={7}
                autoFocus
                value={draftNote}
                onChange={(e) => {
                  setDraftNote(e.target.value);
                  if (noteStatus !== "idle") setNoteStatus("idle");
                }}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                    e.preventDefault();
                    handleNoteSubmit();
                  }
                }}
                placeholder="Viết mẹo nhớ, công thức, hoặc bẫy đề thi cho câu hỏi này..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50/70 p-3.5 text-sm leading-relaxed text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                <span>Nhấn Ctrl + Enter để lưu nhanh · Esc để đóng</span>
                <span>{draftNote.length} ký tự</span>
              </div>
              {noteStatus === "saved" && (
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Đã lưu ghi chú thành công ✓
                </p>
              )}
              {noteStatus === "error" && (
                <p className="text-xs font-semibold text-rose-600">
                  Không lưu được ghi chú. Vui lòng thử lại!
                </p>
              )}
            </div>

            <div className="mt-4 flex items-center justify-end gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setNoteModalOpen(false)}
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Đóng
              </button>
              <button
                type="button"
                disabled={noteStatus === "saving"}
                onClick={async () => {
                  await handleNoteSubmit();
                }}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                {noteStatus === "saving" ? "Đang lưu..." : "Lưu ghi chú"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Image Lightbox Modal */}
      {zoomSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
          onClick={() => setZoomSrc(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl rounded-2xl bg-white p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomSrc(null)}
              className="absolute -top-3 -right-3 rounded-full bg-slate-900 p-1.5 text-white shadow-lg"
            >
              <X className="h-4 w-4" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={zoomSrc} alt="Phóng to" className="max-h-[82vh] w-auto rounded object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}
