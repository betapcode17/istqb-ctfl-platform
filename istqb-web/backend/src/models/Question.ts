import mongoose, { Schema, Document } from "mongoose";

export interface IOption {
  key: string;
  text: string;
  image?: string | null;
}

export interface IAlsoInExam {
  id: string;
  source_exam: string;
  source_label: string;
  question_number: string;
}

export interface IQuestion extends Document {
  id: string;
  source_exam: string;
  source_label: string;
  source_files: string[];
  question_number: string;
  is_appendix: boolean;
  language: string;
  question: string;
  question_vi?: string | null;
  tables: string[][][];
  images: string[];
  options: IOption[];
  options_vi?: { key: string; text: string }[];
  select_count: number;
  correct_answers: string[];
  explanation?: string | null;
  explanation_vi?: string | null;
  explanation_images: string[];
  learning_objective?: string | null;
  k_level?: string | null;
  chapter?: string | null;
  knowledge?: string | null;
  points: number;
  also_in_exams: IAlsoInExam[];
}

const OptionSchema = new Schema<IOption>(
  {
    key: { type: String, required: true },
    text: { type: String, default: "" },
    image: { type: String, default: null },
  },
  { _id: false }
);

const AlsoInExamSchema = new Schema<IAlsoInExam>(
  {
    id: String,
    source_exam: String,
    source_label: String,
    question_number: String,
  },
  { _id: false }
);

const QuestionSchema = new Schema<IQuestion>(
  {
    id: { type: String, required: true, unique: true, index: true },
    source_exam: { type: String, required: true, index: true },
    source_label: { type: String, required: true },
    source_files: { type: [String], default: [] },
    question_number: { type: String, required: true },
    is_appendix: { type: Boolean, default: false },
    language: { type: String, default: "en" },
    question: { type: String, required: true },
    question_vi: { type: String, default: null },
    tables: { type: Schema.Types.Mixed, default: [] },
    images: { type: [String], default: [] },
    options: { type: [OptionSchema], required: true },
    options_vi: {
      type: [{ key: { type: String, required: true }, text: { type: String, default: "" }, _id: false }],
      default: [],
    },
    select_count: { type: Number, default: 1 },
    correct_answers: { type: [String], required: true },
    explanation: { type: String, default: null },
    explanation_vi: { type: String, default: null },
    explanation_images: { type: [String], default: [] },
    learning_objective: { type: String, default: null, index: true },
    k_level: { type: String, default: null, index: true },
    chapter: { type: String, default: null, index: true },
    knowledge: { type: String, default: null },
    points: { type: Number, default: 1 },
    also_in_exams: { type: [AlsoInExamSchema], default: [] },
  },
  { timestamps: true }
);

QuestionSchema.index({ question: "text", knowledge: "text", learning_objective: "text" });

export const Question = mongoose.model<IQuestion>("Question", QuestionSchema);
