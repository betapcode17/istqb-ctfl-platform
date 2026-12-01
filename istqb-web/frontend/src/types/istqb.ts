export interface QuestionOption {
  key: string;
  text: string;
  image?: string | null;
}

export interface QuestionItem {
  id: string;
  source_exam: string;
  source_label: string;
  question_number: string;
  is_appendix?: boolean;
  question: string;
  tables?: string[][][];
  images?: string[];
  options: QuestionOption[];
  select_count: number;
  correct_answers?: string[];
  explanation?: string | null;
  explanation_vi?: string | null;
  explanation_images?: string[];
  learning_objective?: string | null;
  k_level?: string | null;
  chapter?: string | null;
  knowledge?: string | null;
  points?: number;
}

export interface TheoryBlock {
  type: "paragraph" | "bullets";
  heading_en?: string;
  heading_vi?: string;
  en: string | string[];
  vi: string | string[];
}

export interface TheorySection {
  section: string;
  title: string;
  title_en?: string;
  title_vi?: string;
  learning_objectives: string[];
  key_points: string[];
  blocks?: TheoryBlock[];
}

export interface TheoryKeyword {
  en: string;
  vi: string;
}

export interface TheoryLoItem {
  code: string;
  k_level: string;
  en: string;
  vi: string;
}

export interface TheoryChapter {
  chapter: string;
  order: number;
  title_vi: string;
  title_en: string;
  keywords?: TheoryKeyword[];
  learning_objectives_list?: TheoryLoItem[];
  sections: TheorySection[];
}

export interface ExamAnswerRecord {
  questionId: string;
  selected: string[];
  isCorrect?: boolean;
}

export interface ChapterBreakdown {
  chapter: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface ExamSession {
  _id: string;
  title: string;
  examSource: string;
  durationMinutes: number;
  startedAt: string;
  submittedAt?: string | null;
  status: "in_progress" | "submitted";
  total: number;
  score: number;
  percentage: number;
  passed: boolean;
  answers: ExamAnswerRecord[];
  flagged: string[];
  chapterBreakdown?: ChapterBreakdown[];
}

export interface MistakeItem {
  _id: string;
  questionId: string;
  chapter?: string | null;
  learningObjective?: string | null;
  wrongCount: number;
  correctStreak: number;
  status: "learning" | "mastered";
  bookmarked: boolean;
  note: string;
  lastWrongAt?: string | null;
  questionData: QuestionItem;
}

export interface StatsOverview {
  requiresAuth?: boolean;
  totalQuestions: number;
  examsTaken: number;
  passedExams: number;
  avgScore: number;
  learningMistakes: number;
  masteredMistakes: number;
  bookmarkedCount: number;
  recentExams: {
    _id: string;
    title: string;
    score: number;
    total: number;
    percentage: number;
    passed: boolean;
    submittedAt?: string | null;
  }[];
  chapterStats: {
    chapter: string;
    bankTotal: number;
    answered: number;
    correct: number;
    accuracy: number | null;
  }[];
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role?: "user" | "admin";
  completedTheory?: string[];
}
