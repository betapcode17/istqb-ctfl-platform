"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { GitBranch } from "lucide-react";
import { MindMapViewer } from "@/components/MindMapViewer";

function MindMapContent() {
  const searchParams = useSearchParams();
  const initialChapter = searchParams.get("chapter") || undefined;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <GitBranch className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              Sơ đồ tư duy Lý thuyết Song ngữ Anh – Việt — ISTQB CTFL v4.0.1
            </h1>
          </div>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Tổng hợp toàn bộ 6 chương từ 604 câu hỏi luyện tập &amp; Syllabus chuẩn. Hỗ trợ chuyển đổi Song ngữ / Tiếng Việt / English, zoom to/nhỏ, kéo di chuyển, tìm kiếm và xem bẫy đề thi từng nhánh.
          </p>
        </div>
      </div>

      <MindMapViewer initialChapter={initialChapter} />
    </div>
  );
}

export default function MindMapPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-slate-500">
          Đang tải sơ đồ tư duy 6 chương...
        </div>
      }
    >
      <MindMapContent />
    </Suspense>
  );
}
