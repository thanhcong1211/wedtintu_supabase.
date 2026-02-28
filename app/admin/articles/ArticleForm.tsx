// app/admin/articles/ArticleForm.tsx
"use client";

import { useState } from "react";
import { useCategories, useCreateArticle, useArticleById } from "@/hooks";

interface ArticleFormProps {
  editingId?: string | null;
  onSuccess: () => void;
}

export default function ArticleForm({ editingId, onSuccess }: ArticleFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    excerpt: "",
    featured_image: "",
    category_id: "",
    is_published: false,
    is_featured: false,
    seo_title: "",
    seo_description: "",
    seo_keywords: "",
  });

  const { data: categories = [] } = useCategories();
  const createMutation = useCreateArticle();
  const { data: editingArticle } = useArticleById(editingId || "");

  // Set form data when editing article loads
  React.useEffect(() => {
    if (editingArticle) {
      setFormData({
        title: editingArticle.title,
        content: editingArticle.content,
        excerpt: editingArticle.excerpt || "",
        featured_image: editingArticle.featured_image || "",
        category_id: editingArticle.category_id,
        is_published: editingArticle.is_published,
        is_featured: editingArticle.is_featured,
        seo_title: editingArticle.seo_title || "",
        seo_description: editingArticle.seo_description || "",
        seo_keywords: editingArticle.seo_keywords || "",
      });
    }
  }, [editingArticle]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content || !formData.category_id) {
      alert("Vui lòng điền đầy đủ thông tin bắt buộc");
      return;
    }

    await createMutation.mutateAsync(formData);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold mb-2">
          Tiêu đề *
        </label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Nhập tiêu đề bài viết"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">
          Danh mục *
        </label>
        <select
          value={formData.category_id}
          onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">-- Chọn danh mục --</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">
          Nội dung *
        </label>
        <textarea
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          rows={10}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Nhập nội dung bài viết (HTML hoặc Markdown)"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">
          Tóm tắt
        </label>
        <textarea
          value={formData.excerpt}
          onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Nhập tóm tắt bài viết"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">
          Link ảnh đại diện
        </label>
        <input
          type="url"
          value={formData.featured_image}
          onChange={(e) => setFormData({ ...formData, featured_image: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="https://..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.is_published}
            onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
            className="w-4 h-4"
          />
          <span className="text-sm font-medium">Công khai</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.is_featured}
            onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
            className="w-4 h-4"
          />
          <span className="text-sm font-medium">Nổi bật</span>
        </label>
      </div>

      <div className="border-t pt-6">
        <h3 className="text-sm font-semibold mb-4">SEO</h3>
        <div className="space-y-4">
          <input
            type="text"
            value={formData.seo_title}
            onChange={(e) => setFormData({ ...formData, seo_title: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="SEO Title (tối đa 60 ký tự)"
            maxLength={60}
          />
          <textarea
            value={formData.seo_description}
            onChange={(e) => setFormData({ ...formData, seo_description: e.target.value })}
            rows={2}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="SEO Description (tối đa 160 ký tự)"
            maxLength={160}
          />
          <input
            type="text"
            value={formData.seo_keywords}
            onChange={(e) => setFormData({ ...formData, seo_keywords: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Keywords (cách nhau bằng dấu phẩy)"
          />
        </div>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={createMutation.isPending}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
        >
          {createMutation.isPending ? "Đang lưu..." : "Lưu bài viết"}
        </button>
      </div>
    </form>
  );
}
