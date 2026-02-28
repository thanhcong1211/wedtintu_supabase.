"use client";

import { useState } from "react";

interface CommentFormValues {
  name: string;
  email: string;
  content: string;
}

interface CommentFormProps {
  onSubmit: (values: CommentFormValues) => void;
  isLoading?: boolean;
}

export default function CommentForm({ onSubmit, isLoading = false }: CommentFormProps) {
  const [formData, setFormData] = useState<CommentFormValues>({
    name: "",
    email: "",
    content: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.content) {
      alert("Vui lòng điền đầy đủ thông tin");
      return;
    }
    onSubmit(formData);
    setFormData({ name: "", email: "", content: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg p-6 border">
      <h3 className="text-lg font-semibold mb-4">Để lại bình luận</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <input
          type="text"
          placeholder="Tên của bạn"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          disabled={isLoading}
        />
        <input
          type="email"
          placeholder="Email của bạn"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          disabled={isLoading}
        />
      </div>

      <textarea
        placeholder="Nội dung bình luận..."
        value={formData.content}
        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
        rows={4}
        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-4"
        disabled={isLoading}
      />

      <button
        type="submit"
        disabled={isLoading}
        className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Đang gửi..." : "Gửi bình luận"}
      </button>

      <p className="text-xs text-gray-500 mt-2">
        Bình luận của bạn sẽ được duyệt trước khi hiển thị.
      </p>
    </form>
  );
}
