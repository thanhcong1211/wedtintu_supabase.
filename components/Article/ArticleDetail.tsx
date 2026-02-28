// components/Article/ArticleDetail.tsx
"use client";

import { ArticleWithCategory } from "@/types";
import { formatDate } from "@/lib/utils";
import Image from "next/image";
import LikeButton from "./LikeButton";
import CommentSection from "./CommentSection";

interface ArticleDetailProps {
  article: ArticleWithCategory;
}

export default function ArticleDetail({ article }: ArticleDetailProps) {
  return (
    <article className="max-w-4xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        {article.category && (
          <span
            className="inline-block px-4 py-2 text-sm font-semibold rounded-full text-white mb-4"
            style={{ backgroundColor: article.category.color || "#6366f1" }}
          >
            {article.category.name}
          </span>
        )}

        <h1 className="text-4xl font-bold mb-4">{article.title}</h1>

        <div className="flex flex-wrap items-center gap-4 text-gray-600">
          <time dateTime={article.published_at || article.created_at}>
            {formatDate(article.published_at || article.created_at)}
          </time>
          <span>👁️ {article.view_count} lượt xem</span>
          <span>💬 {article.comment_count} bình luận</span>
        </div>
      </header>

      {/* Featured Image */}
      {article.featured_image && (
        <div className="relative w-full h-96 mb-8 rounded-lg overflow-hidden">
          <Image
            src={article.featured_image}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Content */}
      <div className="prose prose-lg max-w-none mb-8">
        {/* Render markdown or HTML */}
        <div
          className="text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </div>

      {/* Actions */}
      <div className="border-t border-b py-6 my-8 flex gap-4">
        <LikeButton articleId={article.id} initialLikeCount={article.like_count} />
      </div>

      {/* Comments Section */}
      <CommentSection articleId={article.id} />
    </article>
  );
}
