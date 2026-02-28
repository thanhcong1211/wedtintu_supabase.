// app/articles/[slug]/page.tsx
"use client";

import { useArticleBySlug } from "@/hooks";
import { ArticleDetail } from "@/components";
import { use } from "react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ArticleDetailPage({ params }: PageProps) {
  const { slug } = use(params);
  const { data: article, isLoading, error } = useArticleBySlug(slug);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-200 rounded-lg h-96 animate-pulse mb-6" />
        <div className="space-y-4">
          <div className="bg-gray-200 rounded h-8 w-3/4 animate-pulse" />
          <div className="bg-gray-200 rounded h-4 w-full animate-pulse" />
          <div className="bg-gray-200 rounded h-4 w-full animate-pulse" />
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-red-600">Không tìm thấy bài viết</h1>
        <p className="text-gray-600 mt-2">Bài viết bạn tìm kiếm không tồn tại hoặc đã được xóa.</p>
      </div>
    );
  }

  return <ArticleDetail article={article} />;
}
