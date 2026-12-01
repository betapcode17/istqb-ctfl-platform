import mongoose, { Schema, Document } from "mongoose";

export interface IMistake extends Document {
  ownerId: string;
  questionId: string;
  chapter?: string | null;
  learningObjective?: string | null;
  wrongCount: number;
  correctStreak: number;
  status: "learning" | "mastered";
  bookmarked: boolean;
  note: string;
  lastWrongAt?: Date | null;
  lastReviewedAt?: Date | null;
}

const MistakeSchema = new Schema<IMistake>(
  {
    ownerId: { type: String, required: true, index: true },
    questionId: { type: String, required: true, index: true },
    chapter: { type: String, default: null },
    learningObjective: { type: String, default: null },
    wrongCount: { type: Number, default: 0 },
    correctStreak: { type: Number, default: 0 },
    status: { type: String, enum: ["learning", "mastered"], default: "learning", index: true },
    bookmarked: { type: Boolean, default: false, index: true },
    note: { type: String, default: "" },
    lastWrongAt: { type: Date, default: null },
    lastReviewedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

MistakeSchema.index({ ownerId: 1, questionId: 1 }, { unique: true });

export const Mistake = mongoose.model<IMistake>("Mistake", MistakeSchema);
