// app/api/articles/route.ts
import { NextRequest, NextResponse } from "next/server";
import { articleService } from "@/services";
import { ArticleFilter } from "@/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const filters: ArticleFilter = {
      is_published: true,
      category_id: searchParams.get("category") || undefined,
      is_featured: searchParams.get("featured")
        ? searchParams.get("featured") === "true"
        : undefined,
      search: searchParams.get("search") || undefined,
      page: parseInt(searchParams.get("page") || "1"),
      limit: parseInt(searchParams.get("limit") || "10"),
      sort: (searchParams.get("sort") as any) || "latest",
    };

    const result = await articleService.getArticles(filters);

    return NextResponse.json(
      {
        success: true,
        data: result.data,
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("GET /api/articles error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to fetch articles",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const article = await articleService.createArticle(body);

    return NextResponse.json(
      {
        success: true,
        data: article,
        message: "Article created successfully",
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("POST /api/articles error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to create article",
      },
      { status: 500 }
    );
  }
}
