// app/admin/comments/page.tsx
"use client";

import { useState } from "react";
import { useUnapprovedCommentsCount } from "@/hooks";
import { formatDate } from "@/lib/utils";

export default function AdminCommentsPage() {
  const [filter, setFilter] = useState<"all" | "approved" | "pending">("pending");
  const { data: pendingCount = 0 } = useUnapprovedCommentsCount();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Quản lý bình luận</h1>
        <div className="flex gap-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg ${
              filter === "all"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            Tất cả
          </button>
          <button
            onClick={() => setFilter("approved")}
            className={`px-4 py-2 rounded-lg ${
              filter === "approved"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            Đã duyệt
          </button>
          <button
            onClick={() => setFilter("pending")}
            className={`px-4 py-2 rounded-lg ${
              filter === "pending"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            Chờ duyệt ({pendingCount})
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b">
          <p className="text-sm text-gray-600">
            Tính năng quản lý bình luận chi tiết sẽ được thêm vào trang này.
            Bạn có thể duyệt hoặc từ chối bình luận từ độc giả.
          </p>
        </div>

        <div className="p-6">
          <p className="text-gray-500 text-center py-12">
            Hiện tại chưa có bình luận nào cần duyệt
          </p>
        </div>
      </div>
    </div>
  );
}
