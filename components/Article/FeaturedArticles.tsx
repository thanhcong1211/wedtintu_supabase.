// components/Article/FeaturedArticles.tsx
"use client";

import Link from "next/link";
import { useFeaturedArticles } from "@/hooks";

export default function FeaturedArticles() {
  const { data, isLoading, error } = useFeaturedArticles();

  console.log("=== FeaturedArticles Debug ===");
  console.log("Data:", data);
  console.log("IsLoading:", isLoading);
  console.log("Error:", error);

  if (isLoading) {
    return (
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Bài viết nổi bật</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-gray-200 rounded h-64 animate-pulse" />
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Bài viết nổi bật</h2>
        <div className="p-4 bg-red-100 text-red-700 rounded">
          Lỗi: {JSON.stringify(error)}
        </div>
      </section>
    );
  }

  if (!data || data.length === 0) {
    return (
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Bài viết nổi bật</h2>
        <div className="p-4 bg-yellow-100 text-yellow-700 rounded">
          Chưa có bài viết nổi bật
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <h2 className="text-3xl font-bold mb-6">Bài viết nổi bật</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.map((article) => (
          <Link key={article.id} href={`/articles/${article.slug}`}>
            <div className="border rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer">
              {article.featured_image && (
                <img
                  src={article.featured_image}
                  alt={article.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">{article.title}</h3>
                <p className="text-gray-600 text-sm">{article.excerpt}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
