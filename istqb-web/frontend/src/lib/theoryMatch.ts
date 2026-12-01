import { apiFetch } from "@/lib/api";
import { QuestionItem, TheoryBlock, TheoryChapter, TheoryLoItem, TheorySection } from "@/types/istqb";

export interface TheoryHighlightContext {
  questionId: string;
  question: string;
  knowledge?: string | null;
  learningObjective?: string | null;
  chapter?: string | null;
  revealResult?: boolean;
  correctOptionTexts?: string[];
  explanation?: string | null;
  explanationVi?: string | null;
}

export interface MatchedTheoryExcerpt {
  blockIndex: number;
  itemIndex: number;
  headingVi?: string;
  headingEn?: string;
  en: string;
  vi: string;
  score: number;
}

export interface ResolvedQuestionTheory {
  chapter: TheoryChapter;
  section: TheorySection;
  loItem: TheoryLoItem | null;
  effectiveLo: string;
  matchedBlockIndexes: number[];
  /** Keys formatted as `${blockIndex}:${itemIndex}` */
  matchedItemKeys: string[];
  excerpts: MatchedTheoryExcerpt[];
  highlightTerms: string[];
}

let cachedChaptersPromise: Promise<TheoryChapter[]> | null = null;
let cachedChaptersData: TheoryChapter[] | null = null;

export function getCachedTheoryChapters(): TheoryChapter[] | null {
  return cachedChaptersData;
}

export async function fetchAllTheoryChapters(): Promise<TheoryChapter[]> {
  if (cachedChaptersData) return cachedChaptersData;
  if (!cachedChaptersPromise) {
    cachedChaptersPromise = apiFetch<{ chapters: TheoryChapter[] }>("/api/theory")
      .then((res) => {
        cachedChaptersData = res.chapters || [];
        return cachedChaptersData;
      })
      .catch((err) => {
        cachedChaptersPromise = null;
        throw err;
      });
  }
  return cachedChaptersPromise;
}

const STOPWORDS = new Set([
  "testing", "test", "tests", "tested", "tester", "testers", "software", "system", "systems",
  "following", "which", "statement", "statements", "correct", "incorrect", "true", "false",
  "should", "would", "could", "about", "these", "those", "their", "there", "where", "when",
  "that", "this", "with", "from", "into", "used", "using", "have", "been", "will", "more",
  "most", "some", "only", "also", "such", "than", "then", "what", "each", "both", "between",
  "because", "within", "through", "during", "after", "before", "under", "over", "being",
  "other", "them", "they", "your", "must", "based", "given", "below", "above", "best",
  "describe", "describes", "example", "answer", "option", "question", "level", "levels",
  "process", "activity", "activities", "project", "team", "work", "product", "quality",
  "của", "các", "những", "trong", "khi", "nào", "được", "là", "một", "không", "câu", "sau",
  "đây", "đúng", "sai", "cho", "với", "từ", "trên", "dưới", "này", "kia", "kiểm", "thử",
  "phần", "mềm", "hệ", "thống", "việc", "nhất", "theo", "như", "bằng", "hoặc", "nhưng",
  "nếu", "thì", "về", "hay", "để", "tới", "bởi", "mục", "chương", "phương", "pháp", "chọn",
]);

function normalizeLower(text: string): string {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

function extractTokens(text: string): string[] {
  const matches = normalizeLower(text).match(/[a-z0-9\-]{4,}|[\p{L}]{4,}/gu) || [];
  const unique: string[] = [];
  const seen = new Set<string>();
  for (const w of matches) {
    const clean = w.replace(/^-+|-+$/g, "");
    if (clean.length < 4 || STOPWORDS.has(clean) || seen.has(clean)) continue;
    seen.add(clean);
    unique.push(clean);
  }
  return unique;
}

function extractBigrams(text: string): string[] {
  const rawWords = (normalizeLower(text).match(/[a-z0-9\-]{3,}/g) || []).filter(
    (w) => !STOPWORDS.has(w)
  );
  const bigrams: string[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < rawWords.length - 1; i++) {
    const bg = `${rawWords[i]} ${rawWords[i + 1]}`;
    if (bg.length >= 8 && !seen.has(bg)) {
      seen.add(bg);
      bigrams.push(bg);
    }
  }
  return bigrams;
}

function extractQuotedPhrases(text: string): string[] {
  const out: string[] = [];
  const rx = /['"“”‘’]([^'"“”‘’]{4,45})['"“”‘’]/g;
  let m: RegExpExecArray | null;
  while ((m = rx.exec(text)) !== null) {
    const phrase = m[1].trim();
    if (phrase.length >= 4) out.push(phrase);
  }
  return out;
}

function blockBelongsToLo(block: TheoryBlock, loCode: string | null | undefined): boolean {
  if (!loCode) return false;
  const h = `${block.heading_vi || ""} ${block.heading_en || ""}`;
  return h.includes(loCode);
}

function scoreTextAgainstSignals(
  haystackRaw: string,
  keywords: { term: string; weight: number }[],
  bigrams: string[],
  tokens: string[]
): { score: number; hitTerms: string[] } {
  const haystack = normalizeLower(haystackRaw);
  let score = 0;
  const hitTerms: string[] = [];

  for (const kw of keywords) {
    const low = normalizeLower(kw.term);
    if (low.length >= 4 && haystack.includes(low)) {
      score += kw.weight;
      hitTerms.push(kw.term);
    }
  }

  for (const bg of bigrams) {
    if (haystack.includes(bg)) {
      score += 4;
      hitTerms.push(bg);
    }
  }

  for (const tk of tokens) {
    if (haystack.includes(tk)) {
      score += tk.length >= 7 ? 2 : 1.2;
      if (tk.length >= 5) {
        hitTerms.push(tk);
      }
    }
  }

  return { score, hitTerms };
}

function findLoInChapters(
  chapters: TheoryChapter[],
  loCode: string
): { chapter: TheoryChapter; section: TheorySection; loItem: TheoryLoItem | null } | null {
  for (const ch of chapters) {
    const sec = ch.sections.find((s) => s.learning_objectives.includes(loCode));
    if (sec) {
      const loItem = (ch.learning_objectives_list || []).find((x) => x.code === loCode) || null;
      return { chapter: ch, section: sec, loItem };
    }
  }
  return null;
}

function findBestSectionFallback(
  chapters: TheoryChapter[],
  chapterName: string | null | undefined,
  loCode: string | null | undefined,
  queryText: string
): { chapter: TheoryChapter; section: TheorySection; loItem: TheoryLoItem | null } | null {
  const candidates = chapterName
    ? chapters.filter((c) => c.chapter.toLowerCase() === chapterName.toLowerCase())
    : chapters;
  const pool = candidates.length > 0 ? candidates : chapters;

  // Check if queryText / knowledge mentions a specific section number like "5.4" or "5.5"
  const secNumMatch = `${loCode || ""} ${queryText}`.match(/\b([1-6]\.[1-9])\b/);
  if (secNumMatch) {
    const targetSec = secNumMatch[1];
    for (const ch of pool) {
      const sec = ch.sections.find(
        (s) => s.section === targetSec || (s.title_vi || "").includes(targetSec) || (s.title_en || "").includes(targetSec)
      );
      if (sec) {
        const firstLo = sec.learning_objectives[0];
        const loItem = (ch.learning_objectives_list || []).find((x) => x.code === firstLo) || null;
        return { chapter: ch, section: sec, loItem };
      }
    }
  }

  const tokens = extractTokens(queryText);
  const bigrams = extractBigrams(queryText);
  let best: { chapter: TheoryChapter; section: TheorySection; score: number } | null = null;

  for (const ch of pool) {
    const kwSignals = (ch.keywords || []).flatMap((k) => [
      ...(k.en ? [{ term: k.en, weight: 6 }] : []),
      ...(k.vi ? [{ term: k.vi, weight: 6 }] : []),
    ]);

    for (const sec of ch.sections) {
      const secText = [
        sec.title_vi || sec.title,
        sec.title_en || "",
        sec.key_points.join(" "),
        (sec.blocks || [])
          .map((b) =>
            [
              b.heading_vi || "",
              b.heading_en || "",
              Array.isArray(b.en) ? b.en.join(" ") : b.en,
              Array.isArray(b.vi) ? b.vi.join(" ") : b.vi,
            ].join(" ")
          )
          .join(" "),
      ].join(" ");
      const { score } = scoreTextAgainstSignals(secText, kwSignals, bigrams, tokens);
      if (!best || score > best.score) {
        best = { chapter: ch, section: sec, score };
      }
    }
  }

  if (!best) return null;
  const firstLo = best.section.learning_objectives[0];
  const loItem = (best.chapter.learning_objectives_list || []).find((x) => x.code === firstLo) || null;
  return { chapter: best.chapter, section: best.section, loItem };
}

export function resolveQuestionTheory(
  ctx: TheoryHighlightContext,
  chapters: TheoryChapter[],
  overrideSectionLo?: string | null
): ResolvedQuestionTheory | null {
  if (!chapters || chapters.length === 0) return null;

  const targetLo = overrideSectionLo || ctx.learningObjective || "";
  const queryParts = [ctx.knowledge || "", ctx.question || ""];
  if (ctx.revealResult) {
    if (ctx.correctOptionTexts?.length) queryParts.push(ctx.correctOptionTexts.join(" "));
    if (ctx.explanation) queryParts.push(ctx.explanation);
    if (ctx.explanationVi) queryParts.push(ctx.explanationVi);
  }
  const queryText = queryParts.filter(Boolean).join(" ");

  let located = targetLo ? findLoInChapters(chapters, targetLo) : null;
  if (!located) {
    located = findBestSectionFallback(chapters, ctx.chapter, targetLo, queryText);
  }
  if (!located) return null;

  const { chapter, section, loItem } = located;
  const effectiveLo = loItem?.code || section.learning_objectives[0] || targetLo;

  const queryLow = normalizeLower(queryText);
  const kwSignals: { term: string; weight: number }[] = [];
  for (const kw of chapter.keywords || []) {
    if (kw.en && kw.en.length >= 4 && queryLow.includes(normalizeLower(kw.en))) {
      kwSignals.push({ term: kw.en, weight: 8 });
    }
    if (kw.vi && kw.vi.length >= 4 && queryLow.includes(normalizeLower(kw.vi))) {
      kwSignals.push({ term: kw.vi, weight: 8 });
    }
  }
  for (const qPhrase of extractQuotedPhrases(queryText)) {
    kwSignals.push({ term: qPhrase, weight: 7 });
  }

  const bigrams = extractBigrams(queryText);
  const tokens = extractTokens(queryText);

  const scoredItems: {
    blockIndex: number;
    itemIndex: number;
    headingVi?: string;
    headingEn?: string;
    en: string;
    vi: string;
    score: number;
    hitTerms: string[];
    isExactLoBlock: boolean;
  }[] = [];

  const blocks = section.blocks || [];
  blocks.forEach((blk, bIdx) => {
    const isExactLo = blockBelongsToLo(blk, effectiveLo);
    const loBonus = isExactLo ? 10 : 0;

    if (Array.isArray(blk.en) || Array.isArray(blk.vi)) {
      const enArr = Array.isArray(blk.en) ? blk.en : [blk.en];
      const viArr = Array.isArray(blk.vi) ? blk.vi : [blk.vi];
      const len = Math.max(enArr.length, viArr.length);
      for (let i = 0; i < len; i++) {
        const enText = enArr[i] || "";
        const viText = viArr[i] || "";
        const combined = `${blk.heading_en || ""} ${blk.heading_vi || ""} ${enText} ${viText}`;
        const res = scoreTextAgainstSignals(combined, kwSignals, bigrams, tokens);
        scoredItems.push({
          blockIndex: bIdx,
          itemIndex: i,
          headingVi: blk.heading_vi,
          headingEn: blk.heading_en,
          en: enText,
          vi: viText,
          score: res.score + loBonus,
          hitTerms: res.hitTerms,
          isExactLoBlock: isExactLo,
        });
      }
    } else {
      const enText = typeof blk.en === "string" ? blk.en : "";
      const viText = typeof blk.vi === "string" ? blk.vi : "";
      const combined = `${blk.heading_en || ""} ${blk.heading_vi || ""} ${enText} ${viText}`;
      const res = scoreTextAgainstSignals(combined, kwSignals, bigrams, tokens);
      scoredItems.push({
        blockIndex: bIdx,
        itemIndex: 0,
        headingVi: blk.heading_vi,
        headingEn: blk.heading_en,
        en: enText,
        vi: viText,
        score: res.score + loBonus,
        hitTerms: res.hitTerms,
        isExactLoBlock: isExactLo,
      });
    }
  });

  // Sort by score descending to select top relevant excerpts
  const sorted = [...scoredItems].sort((a, b) => b.score - a.score);
  const topScore = sorted[0]?.score || 0;
  const maxTextScore = Math.max(...scoredItems.map((x) => x.score - (x.isExactLoBlock ? 10 : 0)), 0);

  let selected = sorted.filter((x) => {
    const rawTextScore = x.score - (x.isExactLoBlock ? 10 : 0);
    if (maxTextScore >= 3) {
      return x.score >= Math.max(3, topScore * 0.65) && rawTextScore >= 2.4;
    }
    return x.isExactLoBlock && x.score >= topScore * 0.85;
  });

  if (selected.length === 0 && sorted.length > 0 && topScore > 0) {
    selected = sorted.slice(0, 2);
  }
  selected = selected.slice(0, 3);

  const matchedBlockIndexes = Array.from(new Set(selected.map((s) => s.blockIndex)));
  const matchedItemKeys = selected.map((s) => `${s.blockIndex}:${s.itemIndex}`);

  const termCounts = new Map<string, number>();
  for (const s of selected) {
    for (const t of s.hitTerms) {
      const norm = t.trim();
      if (norm.length >= 4) {
        termCounts.set(norm, (termCounts.get(norm) || 0) + 1);
      }
    }
  }
  const highlightTerms = Array.from(termCounts.keys())
    .sort((a, b) => b.length - a.length)
    .slice(0, 12);

  return {
    chapter,
    section,
    loItem,
    effectiveLo,
    matchedBlockIndexes,
    matchedItemKeys,
    excerpts: selected.map((s) => ({
      blockIndex: s.blockIndex,
      itemIndex: s.itemIndex,
      headingVi: s.headingVi,
      headingEn: s.headingEn,
      en: s.en,
      vi: s.vi,
      score: s.score,
    })),
    highlightTerms,
  };
}

export function buildHighlightContextFromQuestion(
  question: QuestionItem,
  options?: {
    revealResult?: boolean;
    correctAnswers?: string[];
    explanation?: string | null;
    explanationVi?: string | null;
  }
): TheoryHighlightContext {
  const effCorrect = options?.correctAnswers || question.correct_answers || [];
  const correctOptionTexts = question.options
    .filter((o) => effCorrect.includes(o.key))
    .map((o) => o.text)
    .filter(Boolean);

  return {
    questionId: question.id,
    question: question.question,
    knowledge: question.knowledge,
    learningObjective: question.learning_objective,
    chapter: question.chapter,
    revealResult: Boolean(options?.revealResult),
    correctOptionTexts,
    explanation: options?.explanation ?? question.explanation,
    explanationVi: options?.explanationVi ?? question.explanation_vi,
  };
}
