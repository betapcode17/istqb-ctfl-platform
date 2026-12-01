import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "ISTQB CTFL v4.0 — Luyện Đề & Ôn Tập Lý Thuyết",
  description:
    "Nền tảng luyện thi chứng chỉ ISTQB CTFL v4.0 với 604 câu hỏi chuẩn, chế độ luyện tập giải thích tức thì, thi thử tính giờ, kho lưu câu sai và lý thuyết 6 chương tiếng Việt.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:py-8">{children}</main>
      </body>
    </html>
  );
}
