// app/api/articles/featured/route.ts
import { NextRequest, NextResponse } from "next/server";
import { articleService } from "@/services";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "5");

    const articles = await articleService.getFeaturedArticles(limit);

    return NextResponse.json(
      {
        success: true,
        data: articles,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("GET /api/articles/featured error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to fetch featured articles",
      },
      { status: 500 }
    );
  }
}
