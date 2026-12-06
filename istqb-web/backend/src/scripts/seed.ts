import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import { connectDB } from "../config/db";
import { Question } from "../models/Question";
import { Theory } from "../models/Theory";

dotenv.config();

async function seed(): Promise<void> {
  await connectDB();

  const dataRoot = path.resolve(__dirname, "../../../../istqb_data");
  const questionsPath = path.join(dataRoot, "questions_deduped.json");
  const theoryPath = path.join(dataRoot, "theory_vi.json");

  if (!fs.existsSync(questionsPath)) {
    throw new Error(`Missing questions file: ${questionsPath}`);
  }
  if (!fs.existsSync(theoryPath)) {
    throw new Error(`Missing theory file: ${theoryPath}`);
  }

  const qJson = JSON.parse(fs.readFileSync(questionsPath, "utf-8"));
  const tJson = JSON.parse(fs.readFileSync(theoryPath, "utf-8"));

  const qOps = qJson.questions.map((q: Record<string, unknown>) => {
    const cleanQ = { ...q };
    if (!cleanQ.explanation_vi) delete cleanQ.explanation_vi;
    if (!cleanQ.question_vi) delete cleanQ.question_vi;
    if (!cleanQ.options_vi) delete cleanQ.options_vi;
    return {
      updateOne: {
        filter: { id: q.id },
        update: { $set: cleanQ },
        upsert: true,
      },
    };
  });

  const qRes = await Question.bulkWrite(qOps, { ordered: false });
  console.log(
    `[SEED] Questions synced: total=${qJson.questions.length}, upserted=${qRes.upsertedCount}, modified=${qRes.modifiedCount}`
  );

  const tOps = tJson.chapters.map((ch: Record<string, unknown>, idx: number) => ({
    updateOne: {
      filter: { chapter: ch.chapter },
      update: { $set: { ...ch, order: idx + 1 } },
      upsert: true,
    },
  }));

  const tRes = await Theory.bulkWrite(tOps, { ordered: false });
  console.log(
    `[SEED] Theories synced: total=${tJson.chapters.length}, upserted=${tRes.upsertedCount}, modified=${tRes.modifiedCount}`
  );

  await mongoose.disconnect();
  console.log("[SEED] Done.");
}

seed().catch((err) => {
  console.error("[SEED] Failed:", err);
  process.exit(1);
});
