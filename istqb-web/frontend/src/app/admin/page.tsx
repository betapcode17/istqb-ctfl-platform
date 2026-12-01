"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Users,
  HelpCircle,
  FileText,
  History,
  Plus,
  Pencil,
  Trash2,
  X,
  ShieldCheck,
  Search,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react";
import { apiFetch, getStoredUser, openAuthModal } from "@/lib/api";
import { QuestionItem } from "@/types/istqb";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  completedTheoryCount: number;
  examsTaken: number;
  avgScore: number;
  mistakesCount: number;
  createdAt?: string;
}

interface AdminExam {
  source_exam: string;
  source_label: string;
  description: string;
  durationMinutes: number;
  isPublished: boolean;
  questionCount: number;
}

interface AdminSession {
  _id: string;
  title: string;
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  submittedAt: string;
  user?: { name: string; email: string } | null;
}

const CHAPTERS = ["Chapter 1", "Chapter 2", "Chapter 3", "Chapter 4", "Chapter 5", "Chapter 6"];
const K_LEVELS = ["K1", "K2", "K3"];

export default function AdminPage() {
  const [authorized, setAuthorized] = useState<"loading" | "denied" | "ok">("loading");
  const [tab, setTab] = useState<"users" | "questions" | "exams" | "sessions">("users");

  // Users state
  const [users, setUsers] = useState<AdminUser[]>([]);

  // Questions state
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [qTotal, setQTotal] = useState(0);
  const [qPage, setQPage] = useState(1);
  const [qSearch, setQSearch] = useState("");
  const [qChapter, setQChapter] = useState("");
  const [qExam, setQExam] = useState("");

  // Question Modal
  const [qModal, setQModal] = useState<"create" | "edit" | null>(null);
  const [qForm, setQForm] = useState({
    id: "",
    source_exam: "istqb_sample_exam_a",
    chapter: "Chapter 1",
    learning_objective: "FL-1.1.1",
    k_level: "K1",
    question: "",
    optA: "",
    optB: "",
    optC: "",
    optD: "",
    optE: "",
    correct_answers: ["a"] as string[],
    explanation: "",
    explanation_vi: "",
    knowledge: "",
  });

  // Exams state
  const [exams, setExams] = useState<AdminExam[]>([]);
  const [examModal, setExamModal] = useState<"create" | "edit" | null>(null);
  const [examForm, setExamForm] = useState({
    source_exam: "",
    source_label: "",
    description: "",
    durationMinutes: 60,
    isPublished: true,
  });
  const [attachExamSlug, setAttachExamSlug] = useState<string | null>(null);
  const [attachSearch, setAttachSearch] = useState("");
  const [attachCandidates, setAttachCandidates] = useState<QuestionItem[]>([]);

  // Sessions state
  const [sessions, setSessions] = useState<AdminSession[]>([]);
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);

  const notify = (msg: string) => {
    setBannerMsg(msg);
    setTimeout(() => setBannerMsg((m) => (m === msg ? null : m)), 3000);
  };

  useEffect(() => {
    const check = () => {
      const u = getStoredUser();
      if (!u || u.role !== "admin") setAuthorized("denied");
      else setAuthorized("ok");
    };
    check();
    window.addEventListener("istqb-auth-changed", check);
    return () => window.removeEventListener("istqb-auth-changed", check);
  }, []);

  const loadUsers = useCallback(() => {
    apiFetch<{ users: AdminUser[] }>("/api/admin/users").then((r) => setUsers(r.users)).catch(() => {});
  }, []);

  const loadExams = useCallback(() => {
    apiFetch<{ exams: AdminExam[] }>("/api/admin/exams").then((r) => setExams(r.exams)).catch(() => {});
  }, []);

  const loadQuestions = useCallback(() => {
    const params = new URLSearchParams({ page: String(qPage), limit: "25" });
    if (qSearch.trim()) params.set("search", qSearch.trim());
    if (qChapter) params.set("chapter", qChapter);
    if (qExam) params.set("source_exam", qExam);
    apiFetch<{ total: number; questions: QuestionItem[] }>(`/api/admin/questions?${params.toString()}`)
      .then((r) => {
        setQuestions(r.questions);
        setQTotal(r.total);
      })
      .catch(() => {});
  }, [qPage, qSearch, qChapter, qExam]);

  const loadSessions = useCallback(() => {
    apiFetch<{ sessions: AdminSession[] }>("/api/admin/sessions").then((r) => setSessions(r.sessions)).catch(() => {});
  }, []);

  useEffect(() => {
    if (authorized !== "ok") return;
    loadUsers();
    loadExams();
    loadSessions();
  }, [authorized, loadUsers, loadExams, loadSessions]);

  useEffect(() => {
    if (authorized === "ok") loadQuestions();
  }, [authorized, loadQuestions]);

  // Close modals on Escape
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQModal(null);
        setExamModal(null);
        setAttachExamSlug(null);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  const handleToggleRole = async (u: AdminUser) => {
    const nextRole = u.role === "admin" ? "user" : "admin";
    try {
      await apiFetch(`/api/admin/users/${u.id}`, {
        method: "PATCH",
        body: JSON.stringify({ role: nextRole }),
      });
      notify(`Đã đổi quyền ${u.email} thành ${nextRole.toUpperCase()}`);
      loadUsers();
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : "Lỗi cập nhật quyền");
    }
  };

  const handleResetPassword = async (u: AdminUser) => {
    const pw = window.prompt(`Nhập mật khẩu mới cho ${u.email} (tối thiểu 6 ký tự):`);
    if (!pw) return;
    if (pw.length < 6) {
      alert("Mật khẩu phải ít nhất 6 ký tự.");
      return;
    }
    await apiFetch(`/api/admin/users/${u.id}`, {
      method: "PATCH",
      body: JSON.stringify({ password: pw }),
    });
    notify(`Đã đặt lại mật khẩu cho ${u.email}`);
  };

  const handleDeleteUser = async (u: AdminUser) => {
    if (!window.confirm(`Xóa tài khoản ${u.email} và toàn bộ dữ liệu thi của họ?`)) return;
    try {
      await apiFetch(`/api/admin/users/${u.id}`, { method: "DELETE" });
      notify(`Đã xóa người dùng ${u.email}`);
      loadUsers();
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : "Không xóa được người dùng");
    }
  };

  const openCreateQuestion = () => {
    setQForm({
      id: "",
      source_exam: exams[0]?.source_exam || "custom_exam",
      chapter: "Chapter 1",
      learning_objective: "FL-1.1.1",
      k_level: "K1",
      question: "",
      optA: "",
      optB: "",
      optC: "",
      optD: "",
      optE: "",
      correct_answers: ["a"],
      explanation: "",
      explanation_vi: "",
      knowledge: "",
    });
    setQModal("create");
  };

  const openEditQuestion = (q: QuestionItem) => {
    const getOpt = (k: string) => q.options.find((o) => o.key === k)?.text || "";
    setQForm({
      id: q.id,
      source_exam: q.source_exam,
      chapter: q.chapter || "Chapter 1",
      learning_objective: q.learning_objective || "",
      k_level: q.k_level || "K1",
      question: q.question,
      optA: getOpt("a"),
      optB: getOpt("b"),
      optC: getOpt("c"),
      optD: getOpt("d"),
      optE: getOpt("e"),
      correct_answers: q.correct_answers || ["a"],
      explanation: q.explanation || "",
      explanation_vi: q.explanation_vi || "",
      knowledge: q.knowledge || "",
    });
    setQModal("edit");
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    const options = [
      { key: "a", text: qForm.optA.trim(), image: null },
      { key: "b", text: qForm.optB.trim(), image: null },
      { key: "c", text: qForm.optC.trim(), image: null },
      { key: "d", text: qForm.optD.trim(), image: null },
    ];
    if (qForm.optE.trim()) options.push({ key: "e", text: qForm.optE.trim(), image: null });

    const payload = {
      source_exam: qForm.source_exam,
      chapter: qForm.chapter,
      learning_objective: qForm.learning_objective.trim() || null,
      k_level: qForm.k_level,
      question: qForm.question.trim(),
      options: options.filter((o) => o.text),
      select_count: qForm.correct_answers.length || 1,
      correct_answers: qForm.correct_answers,
      explanation: qForm.explanation.trim() || null,
      explanation_vi: qForm.explanation_vi.trim() || null,
      knowledge: qForm.knowledge.trim() || null,
    };

    try {
      if (qModal === "create") {
        await apiFetch("/api/admin/questions", { method: "POST", body: JSON.stringify(payload) });
        notify("Đã thêm câu hỏi mới!");
      } else if (qModal === "edit") {
        await apiFetch(`/api/admin/questions/${encodeURIComponent(qForm.id)}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        notify("Đã cập nhật câu hỏi!");
      }
      setQModal(null);
      loadQuestions();
      loadExams();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Lỗi khi lưu câu hỏi");
    }
  };

  const handleDeleteQuestion = async (id: string) => {
    if (!window.confirm(`Xóa câu hỏi ${id}?`)) return;
    await apiFetch(`/api/admin/questions/${encodeURIComponent(id)}`, { method: "DELETE" });
    notify(`Đã xóa câu hỏi ${id}`);
    loadQuestions();
    loadExams();
  };

  const handleSaveExam = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (examModal === "create") {
        await apiFetch("/api/admin/exams", { method: "POST", body: JSON.stringify(examForm) });
        notify("Đã tạo bộ đề mới!");
      } else if (examModal === "edit") {
        await apiFetch(`/api/admin/exams/${encodeURIComponent(examForm.source_exam)}`, {
          method: "PUT",
          body: JSON.stringify(examForm),
        });
        notify("Đã cập nhật bộ đề!");
      }
      setExamModal(null);
      loadExams();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Lỗi lưu đề thi");
    }
  };

  const handleToggleExamPublish = async (ex: AdminExam) => {
    await apiFetch(`/api/admin/exams/${encodeURIComponent(ex.source_exam)}`, {
      method: "PUT",
      body: JSON.stringify({ isPublished: !ex.isPublished }),
    });
    loadExams();
  };

  const handleDeleteExam = async (ex: AdminExam) => {
    if (!window.confirm(`Xóa bộ đề "${ex.source_label}"? (Các câu hỏi gốc vẫn được giữ trong ngân hàng chung)`)) {
      return;
    }
    await apiFetch(`/api/admin/exams/${encodeURIComponent(ex.source_exam)}`, { method: "DELETE" });
    notify(`Đã xóa bộ đề ${ex.source_label}`);
    loadExams();
  };

  const loadAttachCandidates = useCallback((searchStr: string) => {
    const params = new URLSearchParams({ limit: "20" });
    if (searchStr.trim()) params.set("search", searchStr.trim());
    apiFetch<{ questions: QuestionItem[] }>(`/api/admin/questions?${params.toString()}`)
      .then((r) => setAttachCandidates(r.questions))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (attachExamSlug) loadAttachCandidates(attachSearch);
  }, [attachExamSlug, attachSearch, loadAttachCandidates]);

  const handleAttachQuestionToExam = async (qId: string) => {
    if (!attachExamSlug) return;
    await apiFetch(`/api/admin/exams/${encodeURIComponent(attachExamSlug)}`, {
      method: "PUT",
      body: JSON.stringify({ attachQuestionIds: [qId] }),
    });
    notify(`Đã thêm câu ${qId} vào đề ${attachExamSlug}`);
    loadExams();
  };

  if (authorized === "loading") {
    return <div className="p-10 text-center text-sm text-slate-500">Đang kiểm tra quyền Quản trị...</div>;
  }

  if (authorized === "denied") {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-rose-200 bg-white p-8 text-center dark:border-rose-900 dark:bg-slate-900">
        <ShieldCheck className="mx-auto h-12 w-12 text-rose-600" />
        <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">Khu vực chỉ dành cho Admin</h2>
        <p className="mt-2 text-sm text-slate-500">
          Vui lòng đăng nhập bằng tài khoản có quyền <strong>ADMIN</strong> để quản lý người dùng, câu hỏi và đề thi.
        </p>
        <button
          type="button"
          onClick={() => openAuthModal("login")}
          className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Đăng nhập tài khoản Admin
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Trang Quản Trị Hệ Thống (Admin)</h1>
          <p className="mt-1 text-sm text-slate-500">
            Quản lý tài khoản học viên, ngân hàng câu hỏi, cấu hình đề thi và theo dõi lượt thi.
          </p>
        </div>

        {bannerMsg && (
          <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm">
            <CheckCircle2 className="h-4 w-4" /> {bannerMsg}
          </div>
        )}
      </div>

      {/* Admin Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        {(
          [
            ["users", `Người dùng (${users.length})`, Users],
            ["questions", `Câu hỏi (${qTotal})`, HelpCircle],
            ["exams", `Đề thi (${exams.length})`, FileText],
            ["sessions", `Lượt thi gần đây (${sessions.length})`, History],
          ] as const
        ).map(([key, label, Icon]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              tab === key
                ? "bg-indigo-600 text-white"
                : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700"
            }`}
          >
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>

      {/* TAB 1: USERS */}
      {tab === "users" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">Học viên</th>
                <th className="px-4 py-3">Quyền</th>
                <th className="px-4 py-3">Bài thi / TB</th>
                <th className="px-4 py-3">Câu sai</th>
                <th className="px-4 py-3">Lý thuyết xong</th>
                <th className="px-4 py-3 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900 dark:text-white">{u.name}</div>
                    <div className="text-slate-500">{u.email}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                        u.role === "admin"
                          ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
                          : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {u.examsTaken} bài · {u.avgScore}%
                  </td>
                  <td className="px-4 py-3">{u.mistakesCount}</td>
                  <td className="px-4 py-3">{u.completedTheoryCount} mục</td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleToggleRole(u)}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium hover:bg-slate-50 dark:border-slate-700"
                      >
                        Đổi quyền
                      </button>
                      <button
                        type="button"
                        onClick={() => handleResetPassword(u)}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium hover:bg-slate-50 dark:border-slate-700"
                      >
                        Đổi MK
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteUser(u)}
                        className="rounded-lg border border-rose-200 px-2.5 py-1 font-medium text-rose-600 hover:bg-rose-50 dark:border-rose-900"
                      >
                        Xóa
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 2: QUESTIONS */}
      {tab === "questions" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-slate-400" />
                <input
                  value={qSearch}
                  onChange={(e) => {
                    setQSearch(e.target.value);
                    setQPage(1);
                  }}
                  placeholder="Tìm ID, nội dung, FL-..."
                  className="rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <select
                value={qChapter}
                onChange={(e) => {
                  setQChapter(e.target.value);
                  setQPage(1);
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="">Tất cả Chương</option>
                {CHAPTERS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={qExam}
                onChange={(e) => {
                  setQExam(e.target.value);
                  setQPage(1);
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="">Tất cả Đề thi</option>
                {exams.map((ex) => (
                  <option key={ex.source_exam} value={ex.source_exam}>
                    {ex.source_label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={openCreateQuestion}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" /> Thêm câu hỏi mới
            </button>
          </div>

          <div className="space-y-2.5">
            {questions.map((q) => (
              <div
                key={q.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-mono font-bold dark:bg-slate-800">
                      {q.id}
                    </span>
                    <span className="rounded bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                      {q.chapter}
                    </span>
                    {q.learning_objective && (
                      <span className="rounded bg-emerald-50 px-2 py-0.5 font-mono text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                        {q.learning_objective} ({q.k_level})
                      </span>
                    )}
                    <span className="text-slate-500">
                      Đáp án: <strong className="uppercase">{(q.correct_answers || []).join(", ")}</strong>
                    </span>
                  </div>
                  <p className="line-clamp-2 text-sm font-medium text-slate-900 dark:text-white">{q.question}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEditQuestion(q)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-50 dark:border-slate-700"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Sửa
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteQuestion(q.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:border-rose-900"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>
              Trang {qPage} / {Math.max(1, Math.ceil(qTotal / 25))} ({qTotal} câu)
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={qPage <= 1}
                onClick={() => setQPage((p) => p - 1)}
                className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
              >
                Trước
              </button>
              <button
                type="button"
                disabled={qPage >= Math.ceil(qTotal / 25)}
                onClick={() => setQPage((p) => p + 1)}
                className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
              >
                Sau
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: EXAMS */}
      {tab === "exams" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setExamForm({
                  source_exam: "",
                  source_label: "",
                  description: "",
                  durationMinutes: 60,
                  isPublished: true,
                });
                setExamModal("create");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" /> Tạo bộ đề thi mới
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {exams.map((ex) => (
              <div
                key={ex.source_exam}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-indigo-600">{ex.source_exam}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        ex.isPublished
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                          : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                      }`}
                    >
                      {ex.isPublished ? "Đang hiển thị" : "Đang ẩn"}
                    </span>
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{ex.source_label}</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {ex.questionCount} câu hỏi · Thời gian thi: {ex.durationMinutes} phút
                  </p>
                  {ex.description && <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{ex.description}</p>}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      setExamForm({
                        source_exam: ex.source_exam,
                        source_label: ex.source_label,
                        description: ex.description || "",
                        durationMinutes: ex.durationMinutes || 60,
                        isPublished: ex.isPublished,
                      });
                      setExamModal("edit");
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium hover:bg-slate-50 dark:border-slate-700"
                  >
                    Sửa thông tin
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttachExamSlug(ex.source_exam)}
                    className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-500/15 dark:text-indigo-300"
                  >
                    + Gán câu hỏi
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleExamPublish(ex)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium hover:bg-slate-50 dark:border-slate-700"
                  >
                    {ex.isPublished ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                    {ex.isPublished ? "Ẩn" : "Hiện"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteExam(ex)}
                    className="rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:border-rose-900"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SESSIONS */}
      {tab === "sessions" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[600px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">Học viên</th>
                <th className="px-4 py-3">Đề thi</th>
                <th className="px-4 py-3">Điểm</th>
                <th className="px-4 py-3">Kết quả</th>
                <th className="px-4 py-3">Thời gian nộp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {sessions.map((s) => (
                <tr key={s._id}>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900 dark:text-white">{s.user?.name || "Khách"}</div>
                    <div className="text-slate-500">{s.user?.email || ""}</div>
                  </td>
                  <td className="px-4 py-3 font-medium">{s.title}</td>
                  <td className="px-4 py-3">
                    {s.score}/{s.total} ({s.percentage}%)
                  </td>
                  <td className="px-4 py-3">
                    <span className={s.passed ? "font-bold text-emerald-600" : "font-bold text-rose-600"}>
                      {s.passed ? "ĐẠT" : "CHƯA ĐẠT"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">
                    {s.submittedAt ? new Date(s.submittedAt).toLocaleString("vi-VN") : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* QUESTION CREATE/EDIT MODAL */}
      {qModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setQModal(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {qModal === "create" ? "Thêm câu hỏi mới" : `Chỉnh sửa câu hỏi ${qForm.id}`}
              </h2>
              <button onClick={() => setQModal(null)} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveQuestion} className="mt-4 space-y-3 text-xs">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold">Bộ đề thi</label>
                  <select
                    value={qForm.source_exam}
                    onChange={(e) => setQForm({ ...qForm, source_exam: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    {exams.map((ex) => (
                      <option key={ex.source_exam} value={ex.source_exam}>
                        {ex.source_label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Chương</label>
                  <select
                    value={qForm.chapter}
                    onChange={(e) => setQForm({ ...qForm, chapter: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    {CHAPTERS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Learning Objective (FL-x.y.z)</label>
                  <input
                    value={qForm.learning_objective}
                    onChange={(e) => setQForm({ ...qForm, learning_objective: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                    placeholder="FL-1.1.1"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">K-Level</label>
                  <select
                    value={qForm.k_level}
                    onChange={(e) => setQForm({ ...qForm, k_level: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  >
                    {K_LEVELS.map((k) => (
                      <option key={k} value={k}>
                        {k}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold">Nội dung câu hỏi *</label>
                <textarea
                  required
                  rows={3}
                  value={qForm.question}
                  onChange={(e) => setQForm({ ...qForm, question: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {(
                  [
                    ["optA", "Đáp án A *"],
                    ["optB", "Đáp án B *"],
                    ["optC", "Đáp án C"],
                    ["optD", "Đáp án D"],
                    ["optE", "Đáp án E (nếu có)"],
                  ] as const
                ).map(([field, label]) => (
                  <div key={field}>
                    <label className="mb-1 block font-semibold">{label}</label>
                    <input
                      required={field === "optA" || field === "optB"}
                      value={qForm[field]}
                      onChange={(e) => setQForm({ ...qForm, [field]: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="mb-1 block font-semibold">Đáp án đúng (chọn 1 hoặc nhiều)</label>
                <div className="flex flex-wrap gap-2">
                  {["a", "b", "c", "d", "e"].map((k) => {
                    const checked = qForm.correct_answers.includes(k);
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => {
                          const next = checked
                            ? qForm.correct_answers.filter((x) => x !== k)
                            : [...qForm.correct_answers, k];
                          setQForm({ ...qForm, correct_answers: next });
                        }}
                        className={`rounded-lg border px-3 py-1 font-bold uppercase ${
                          checked
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : "border-slate-300 dark:border-slate-700"
                        }`}
                      >
                        {k}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold">Giải thích Tiếng Việt</label>
                <textarea
                  rows={2}
                  value={qForm.explanation_vi}
                  onChange={(e) => setQForm({ ...qForm, explanation_vi: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold">Giải thích Tiếng Anh</label>
                <textarea
                  rows={2}
                  value={qForm.explanation}
                  onChange={(e) => setQForm({ ...qForm, explanation: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setQModal(null)}
                  className="rounded-xl border border-slate-300 px-4 py-2 font-semibold dark:border-slate-700"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700"
                >
                  {qModal === "create" ? "Thêm câu hỏi" : "Lưu thay đổi"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EXAM CREATE/EDIT MODAL */}
      {examModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setExamModal(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {examModal === "create" ? "Tạo bộ đề thi mới" : "Cập nhật thông tin bộ đề"}
              </h2>
              <button onClick={() => setExamModal(null)} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSaveExam} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold">Tên bộ đề *</label>
                <input
                  required
                  value={examForm.source_label}
                  onChange={(e) => setExamForm({ ...examForm, source_label: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                  placeholder="Đề thi thử Tổng hợp #11"
                />
              </div>
              {examModal === "create" && (
                <div>
                  <label className="mb-1 block font-semibold">Mã đề (tùy chọn)</label>
                  <input
                    value={examForm.source_exam}
                    onChange={(e) => setExamForm({ ...examForm, source_exam: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                    placeholder="de_11"
                  />
                </div>
              )}
              <div>
                <label className="mb-1 block font-semibold">Thời gian làm bài mặc định (phút)</label>
                <input
                  type="number"
                  min={5}
                  max={180}
                  value={examForm.durationMinutes}
                  onChange={(e) => setExamForm({ ...examForm, durationMinutes: Number(e.target.value) })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold">Mô tả</label>
                <textarea
                  rows={2}
                  value={examForm.description}
                  onChange={(e) => setExamForm({ ...examForm, description: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <label className="flex items-center gap-2 font-semibold">
                <input
                  type="checkbox"
                  checked={examForm.isPublished}
                  onChange={(e) => setExamForm({ ...examForm, isPublished: e.target.checked })}
                />
                Hiển thị công khai cho học viên
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setExamModal(null)}
                  className="rounded-xl border border-slate-300 px-4 py-2 font-semibold dark:border-slate-700"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700"
                >
                  Lưu đề thi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ATTACH QUESTIONS TO EXAM MODAL */}
      {attachExamSlug && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setAttachExamSlug(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Gán thêm câu hỏi từ ngân hàng vào đề: <span className="font-mono text-indigo-600">{attachExamSlug}</span>
              </h2>
              <button onClick={() => setAttachExamSlug(null)} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            <input
              value={attachSearch}
              onChange={(e) => setAttachSearch(e.target.value)}
              placeholder="Tìm câu hỏi muốn thêm vào đề..."
              className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
            <div className="mt-3 space-y-2">
              {attachCandidates.map((q) => (
                <div
                  key={q.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 p-3 text-xs dark:border-slate-800"
                >
                  <div className="flex-1">
                    <div className="font-mono text-[11px] text-indigo-600">
                      {q.id} · {q.chapter}
                    </div>
                    <div className="line-clamp-1 font-medium text-slate-800 dark:text-slate-200">{q.question}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttachQuestionToExam(q.id)}
                    className="shrink-0 rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white hover:bg-indigo-700"
                  >
                    + Thêm
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
