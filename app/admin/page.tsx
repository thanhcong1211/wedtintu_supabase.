// app/admin/page.tsx
"use client";

import Link from "next/link";

export default function AdminPage() {
  const adminLinks = [
    {
      title: "Quản lý bài viết",
      description: "Tạo, chỉnh sửa, xóa bài viết",
      href: "/admin/articles",
    },
    {
      title: "Quản lý danh mục",
      description: "Quản lý các danh mục bài viết",
      href: "/admin/categories",
    },
    {
      title: "Quản lý bình luận",
      description: "Duyệt và quản lý bình luận",
      href: "/admin/comments",
    },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Bảng quản lý</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {adminLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-bold mb-2 text-indigo-600">
              {link.title}
            </h3>
            <p className="text-gray-600">{link.description}</p>
          </Link>
        ))}
      </div>

      <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-lg font-bold text-blue-900 mb-2">💡 Hướng dẫn</h2>
        <ul className="list-disc list-inside text-blue-800 space-y-1">
          <li>Tạo bài viết mới và quản lý các bài viết hiện có</li>
          <li>Tổ chức bài viết theo danh mục khác nhau</li>
          <li>Duyệt và quản lý bình luận từ độc giả</li>
        </ul>
      </div>
    </div>
  );
}
