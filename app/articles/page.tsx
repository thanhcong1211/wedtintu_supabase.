// app/articles/page.tsx
"use client";

import { useState } from "react";
import { useArticles } from "@/hooks";
import { ArticleList } from "@/components";

export default function ArticlesPage() {
  const [page, setPage] = useState(1);

  const { data: articlesData, isLoading } = useArticles({
    page,
    limit: 12,
    is_published: true,
  });

  const articles = articlesData?.data || [];
  const total = articlesData?.total || 0;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Tất cả bài viết</h1>

      <ArticleList
        articles={articles}
        total={total}
        page={page}
        limit={12}
        onPageChange={setPage}
        isLoading={isLoading}
      />
    </div>
  );
}
