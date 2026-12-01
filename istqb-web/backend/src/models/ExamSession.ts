import mongoose, { Schema, Document } from "mongoose";

export interface IExamAnswer {
  questionId: string;
  selected: string[];
  isCorrect?: boolean;
}

export interface IChapterStat {
  chapter: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface IExamSession extends Document {
  ownerId: string;
  mode: "mock" | "custom";
  examSource: string;
  title: string;
  durationMinutes: number;
  startedAt: Date;
  submittedAt?: Date | null;
  status: "in_progress" | "submitted";
  questionIds: string[];
  answers: IExamAnswer[];
  flagged: string[];
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  chapterBreakdown: IChapterStat[];
}

const ExamAnswerSchema = new Schema<IExamAnswer>(
  {
    questionId: { type: String, required: true },
    selected: { type: [String], default: [] },
    isCorrect: { type: Boolean },
  },
  { _id: false }
);

const ChapterStatSchema = new Schema<IChapterStat>(
  {
    chapter: { type: String, required: true },
    correct: { type: Number, required: true },
    total: { type: Number, required: true },
    percentage: { type: Number, required: true },
  },
  { _id: false }
);

const ExamSessionSchema = new Schema<IExamSession>(
  {
    ownerId: { type: String, required: true, index: true },
    mode: { type: String, enum: ["mock", "custom"], default: "mock" },
    examSource: { type: String, required: true },
    title: { type: String, required: true },
    durationMinutes: { type: Number, default: 60 },
    startedAt: { type: Date, default: Date.now },
    submittedAt: { type: Date, default: null },
    status: { type: String, enum: ["in_progress", "submitted"], default: "in_progress", index: true },
    questionIds: { type: [String], required: true },
    answers: { type: [ExamAnswerSchema], default: [] },
    flagged: { type: [String], default: [] },
    score: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 },
    passed: { type: Boolean, default: false },
    chapterBreakdown: { type: [ChapterStatSchema], default: [] },
  },
  { timestamps: true }
);

export const ExamSession = mongoose.model<IExamSession>("ExamSession", ExamSessionSchema);
