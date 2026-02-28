// components/Category/CategoryList.tsx
"use client";

import Link from "next/link";
import { Category } from "@/types";

interface CategoryListProps {
  categories: (Category & { article_count?: number })[];
}

export default function CategoryList({ categories }: CategoryListProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/category/${category.slug}`}
          className="group"
        >
          <div
            className="p-4 rounded-lg text-center text-white hover:scale-105 transition-transform"
            style={{ backgroundColor: category.color || "#6366f1" }}
          >
            {category.icon && <div className="text-3xl mb-2">{category.icon}</div>}
            <h3 className="font-semibold text-sm line-clamp-2">
              {category.name}
            </h3>
            {category.article_count !== undefined && (
              <p className="text-xs opacity-90 mt-1">
                ({category.article_count})
              </p>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
