// app/admin/articles/page.tsx
"use client";

import { useState } from "react";
import { useArticles, useCreateArticle, useUpdateArticle, useDeleteArticle } from "@/hooks";
import ArticleForm from "./ArticleForm";

export default function AdminArticlesPage() {
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const { data: articlesData, isLoading } = useArticles({
    page,
    limit: 10,
  });

  const createMutation = useCreateArticle();
  const updateMutation = useUpdateArticle();
  const deleteMutation = useDeleteArticle();

  const articles = articlesData?.data || [];

  const handleDelete = async (id: string) => {
    if (confirm("Bạn chắc chắn muốn xóa bài viết này?")) {
      await deleteMutation.mutateAsync(id);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Quản lý bài viết</h1>
        <button
          onClick={() => {
            setEditingId(null);
            setShowForm(!showForm);
          }}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
        >
          {showForm ? "✕ Hủy" : "+ Tạo bài viết"}
        </button>
      </div>

      {showForm && (
        <div className="mb-8 bg-white rounded-lg shadow-md p-6">
          <ArticleForm
            editingId={editingId}
            onSuccess={() => {
              setShowForm(false);
              setEditingId(null);
            }}
          />
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Tiêu đề</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Danh mục</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Trạng thái</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Lượt xem</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center">
                  Đang tải...
                </td>
              </tr>
            ) : articles.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                  Không có bài viết nào
                </td>
              </tr>
            ) : (
              articles.map((article) => (
                <tr key={article.id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium">{article.title}</td>
                  <td className="px-6 py-4 text-sm">{article.category?.name}</td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        article.is_published
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {article.is_published ? "Công khai" : "Nháp"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{article.view_count}</td>
                  <td className="px-6 py-4 text-sm space-x-2">
                    <button
                      onClick={() => setEditingId(article.id)}
                      className="text-indigo-600 hover:text-indigo-700"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDelete(article.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
