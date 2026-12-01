import React from "react";

const TRAP_REGEX = /\b(NOT|EXCEPT|BEST|MOST|LEAST|MINIMAL|MINIMUM|INCORRECT|CORRECT|CORRECTLY|ONLY|NEVER|ALWAYS)\b/g;

export function highlightTrapWords(text: string): React.ReactNode {
  if (!text) return null;
  const parts = text.split(TRAP_REGEX);
  return parts.map((part, i) => {
    if (i % 2 === 1) {
      return (
        <span
          key={i}
          className="mx-0.5 rounded bg-amber-100 px-1 py-0.5 font-semibold text-amber-900 dark:bg-amber-500/20 dark:text-amber-300"
        >
          {part}
        </span>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function highlightTheoryTerms(text: string, terms: string[]): React.ReactNode {
  if (!text) return null;
  const cleanTerms = Array.from(
    new Set(
      terms
        .map((t) => t.trim())
        .filter((t) => t.length >= 4)
    )
  ).sort((a, b) => b.length - a.length);

  if (cleanTerms.length === 0) return text;

  const rx = new RegExp(`(${cleanTerms.map(escapeRegex).join("|")})`, "gi");
  const parts = text.split(rx);
  if (parts.length <= 1) return text;

  return parts.map((part, i) => {
    if (i % 2 === 1) {
      return (
        <mark
          key={i}
          className="rounded bg-yellow-200 px-0.5 font-semibold text-slate-950 dark:bg-yellow-400/40 dark:text-yellow-100"
        >
          {part}
        </mark>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}
