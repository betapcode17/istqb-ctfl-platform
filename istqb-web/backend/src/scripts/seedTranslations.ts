import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "../config/db";
import { Question } from "../models/Question";

dotenv.config();

async function translateChunk(chunk: string): Promise<string> {
  const headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
  };
  const urls = [
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(chunk)}`,
    `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=vi&q=${encodeURIComponent(chunk)}`,
  ];

  for (let attempt = 0; attempt < 3; attempt++) {
    for (const url of urls) {
      try {
        const res = await fetch(url, { headers, signal: AbortSignal.timeout(8000) });
        if (!res.ok) continue;
        const data = (await res.json()) as unknown;
        if (url.includes("translate_a/single") && Array.isArray(data) && Array.isArray(data[0])) {
          const text = (data[0] as unknown[][])
            .map((seg) => (Array.isArray(seg) ? String(seg[0] || "") : ""))
            .join("");
          if (text.trim()) return text;
        }
        if (Array.isArray(data) && typeof data[0] === "string" && data[0].trim()) {
          return data[0];
        }
      } catch {
        // retry
      }
    }
    await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
  }
  throw new Error("Failed to translate chunk");
}

async function translateText(text: string): Promise<string> {
  const clean = text.trim();
  if (!clean) return "";
  if (clean.length <= 1200) return translateChunk(clean);

  const lines = clean.split("\n");
  const chunks: string[] = [];
  let buf = "";
  for (const line of lines) {
    if (buf && buf.length + line.length + 1 > 1200) {
      chunks.push(buf);
      buf = line;
    } else {
      buf = buf ? `${buf}\n${line}` : line;
    }
  }
  if (buf) chunks.push(buf);

  const out: string[] = [];
  for (const c of chunks) {
    if (c.length <= 1200) {
      out.push(await translateChunk(c));
    } else {
      const parts = c.match(/.{1,1100}(?:\s+|$)/g) || [c];
      const trs: string[] = [];
      for (const p of parts) {
        trs.push(await translateChunk(p.trim()));
      }
      out.push(trs.join(" "));
    }
  }
  return out.join("\n");
}

async function run(): Promise<void> {
  await connectDB();

  const all = await Question.find({}).select("id question question_vi options options_vi explanation explanation_vi").lean();
  const todo = all.filter((q) => {
    const hasQ = Boolean(q.question_vi);
    const hasOpts = Array.isArray(q.options_vi) && q.options_vi.length === q.options.length;
    const hasExpl = !q.explanation || Boolean(q.explanation_vi);
    return !(hasQ && hasOpts && hasExpl);
  });

  console.log(`[SEED_TRANSLATIONS] Total: ${all.length}, Pending: ${todo.length}`);

  let done = 0;
  let failed = 0;
  const CONCURRENCY = 5;

  for (let i = 0; i < todo.length; i += CONCURRENCY) {
    const batch = todo.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async (q) => {
        try {
          const updates: Record<string, unknown> = {};
          if (!q.question_vi && q.question) {
            updates.question_vi = await translateText(q.question);
          }
          if (!(Array.isArray(q.options_vi) && q.options_vi.length === q.options.length)) {
            const optsVi: { key: string; text: string }[] = [];
            for (const opt of q.options) {
              optsVi.push({
                key: opt.key,
                text: opt.text ? await translateText(opt.text) : "",
              });
            }
            updates.options_vi = optsVi;
          }
          if (!q.explanation_vi && q.explanation) {
            updates.explanation_vi = await translateText(q.explanation);
          }

          if (Object.keys(updates).length > 0) {
            await Question.updateOne({ id: q.id }, { $set: updates });
          }
          done += 1;
        } catch (err) {
          failed += 1;
          console.error(`[SEED_TRANSLATIONS] Failed on ${q.id}:`, (err as Error).message);
        }
      })
    );

    if ((i + CONCURRENCY) % 50 === 0 || i + CONCURRENCY >= todo.length) {
      console.log(`[SEED_TRANSLATIONS] Progress: ${Math.min(i + CONCURRENCY, todo.length)}/${todo.length} (ok=${done}, failed=${failed})`);
    }
  }

  await mongoose.disconnect();
  console.log(`[SEED_TRANSLATIONS] Finished: ok=${done}, failed=${failed}`);
}

run().catch((err) => {
  console.error("[SEED_TRANSLATIONS] Fatal:", err);
  process.exit(1);
});
