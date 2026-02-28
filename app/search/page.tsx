// app/search/page.tsx
"use client";

import { useSearchParams } from "next/navigation";
import { useSearchArticles } from "@/hooks";
import { ArticleCard } from "@/components";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const { data: articles = [], isLoading, error } = useSearchArticles(query);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-2">Kết quả tìm kiếm</h1>
      <p className="text-gray-600 mb-8">
        Tìm kiếm: <strong>{query}</strong>
      </p>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-gray-200 rounded-lg h-64 animate-pulse" />
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">
            Không tìm thấy bài viết nào phù hợp với từ khoá "{query}"
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
