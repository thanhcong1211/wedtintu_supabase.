// components/Article/ArticleCard.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArticleWithCategory } from "@/types";
import { formatDate } from "@/lib/utils";

interface ArticleCardProps {
  article: ArticleWithCategory;
  featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  return (
    <div
      className={`
        rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow
        ${featured ? "md:col-span-2 flex" : ""}
      `}
    >
      {article.featured_image && (
        <div className={`relative ${featured ? "w-1/3 min-h-[300px]" : "w-full h-48"}`}>
          <Image
            src={article.featured_image}
            alt={article.title}
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      <div className={`p-4 flex-1 flex flex-col justify-between bg-white`}>
        {article.category && (
          <Link href={`/category/${article.category.slug}`}>
            <span
              className="inline-block px-3 py-1 text-xs font-semibold rounded-full text-white mb-2"
              style={{ backgroundColor: article.category.color || "#6366f1" }}
            >
              {article.category.name}
            </span>
          </Link>
        )}

        <h3 className="text-lg font-bold mb-2 line-clamp-2 hover:text-indigo-600">
          <Link href={`/article/${article.slug}`}>
            {article.title}
          </Link>
        </h3>

        {article.excerpt && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {article.excerpt}
          </p>
        )}

        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>{formatDate(article.published_at || article.created_at)}</span>
          <div className="flex gap-3">
            <span>👁️ {article.view_count}</span>
            <span>❤️ {article.like_count}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
