"use client";

import { useState } from "react";
import { useArticles, useCategories } from "@/hooks";
import { ArticleList, FeaturedArticles, CategoryList } from "@/components";

export default function HomePage() {
  const [page, setPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();

  const { data: articlesData, isLoading: articlesLoading } = useArticles({
    page,
    limit: 12,
    is_published: true,
    category_id: selectedCategory,
  });

  const { data: categories = [] } = useCategories();

  const articles = articlesData?.data || [];
  const total = articlesData?.total || 0;

  return (
    <>
      {/* Featured Articles */}
      <FeaturedArticles />

      {/* Categories */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Danh mục</h2>
        <CategoryList categories={categories} />
      </section>

      {/* All Articles */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Bài viết mới</h2>
          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(undefined)}
              className="text-sm text-indigo-600 hover:text-indigo-700"
            >
              ✕ Xóa lọc
            </button>
          )}
        </div>

        <ArticleList
          articles={articles}
          total={total}
          page={page}
          limit={12}
          onPageChange={setPage}
          isLoading={articlesLoading}
        />
      </section>
    </>
  );
}





