import mongoose, { Schema, Document } from "mongoose";

export interface ITheoryBlock {
  type: "paragraph" | "bullets";
  heading_en?: string;
  heading_vi?: string;
  en: string | string[];
  vi: string | string[];
}

export interface ITheorySection {
  section: string;
  title: string;
  title_en?: string;
  title_vi?: string;
  learning_objectives: string[];
  key_points: string[];
  blocks?: ITheoryBlock[];
}

export interface ITheoryKeyword {
  en: string;
  vi: string;
}

export interface ITheoryLoItem {
  code: string;
  k_level: string;
  en: string;
  vi: string;
}

export interface ITheory extends Document {
  chapter: string;
  order: number;
  title_vi: string;
  title_en: string;
  keywords: ITheoryKeyword[];
  learning_objectives_list: ITheoryLoItem[];
  sections: ITheorySection[];
}

const TheoryBlockSchema = new Schema<ITheoryBlock>(
  {
    type: { type: String, enum: ["paragraph", "bullets"], required: true },
    heading_en: { type: String },
    heading_vi: { type: String },
    en: { type: Schema.Types.Mixed, required: true },
    vi: { type: Schema.Types.Mixed, required: true },
  },
  { _id: false }
);

const TheorySectionSchema = new Schema<ITheorySection>(
  {
    section: { type: String, required: true },
    title: { type: String, required: true },
    title_en: { type: String },
    title_vi: { type: String },
    learning_objectives: { type: [String], default: [], index: true },
    key_points: { type: [String], default: [] },
    blocks: { type: [TheoryBlockSchema], default: [] },
  },
  { _id: false }
);

const TheorySchema = new Schema<ITheory>(
  {
    chapter: { type: String, required: true, unique: true, index: true },
    order: { type: Number, required: true },
    title_vi: { type: String, required: true },
    title_en: { type: String, required: true },
    keywords: { type: [{ en: String, vi: String, _id: false }], default: [] },
    learning_objectives_list: {
      type: [{ code: String, k_level: String, en: String, vi: String, _id: false }],
      default: [],
    },
    sections: { type: [TheorySectionSchema], default: [] },
  },
  { timestamps: true }
);

export const Theory = mongoose.model<ITheory>("Theory", TheorySchema);
