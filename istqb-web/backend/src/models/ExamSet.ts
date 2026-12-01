import mongoose, { Schema, Document } from "mongoose";

export interface IExamSet extends Document {
  source_exam: string;
  source_label: string;
  description: string;
  durationMinutes: number;
  isPublished: boolean;
  order: number;
}

const ExamSetSchema = new Schema<IExamSet>(
  {
    source_exam: { type: String, required: true, unique: true, index: true },
    source_label: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    durationMinutes: { type: Number, default: 60 },
    isPublished: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 100 },
  },
  { timestamps: true }
);

export const ExamSet = mongoose.model<IExamSet>("ExamSet", ExamSetSchema);
