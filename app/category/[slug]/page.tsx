// app/category/[slug]/page.tsx
"use client";

import { useState } from "react";
import { useCategoryBySlug, useArticles } from "@/hooks";
import { ArticleList } from "@/components";
import { use } from "react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function CategoryPage({ params }: PageProps) {
  const { slug } = use(params);
  const [page, setPage] = useState(1);

  const { data: category } = useCategoryBySlug(slug);

  const { data: articlesData, isLoading } = useArticles({
    page,
    limit: 12,
    is_published: true,
    category_id: category?.id,
  });

  const articles = articlesData?.data || [];
  const total = articlesData?.total || 0;

  if (!category && !isLoading) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-red-600">Danh mục không tồn tại</h1>
      </div>
    );
  }

  return (
    <div>
      <div
        className="rounded-lg p-8 mb-8 text-white"
        style={{ backgroundColor: category?.color || "#6366f1" }}
      >
        <h1 className="text-4xl font-bold">{category?.name}</h1>
        {category?.description && (
          <p className="mt-2 text-lg opacity-90">{category.description}</p>
        )}
      </div>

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
