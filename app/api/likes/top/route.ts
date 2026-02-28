// app/api/likes/top/route.ts
import { NextRequest, NextResponse } from "next/server";
import { likeService } from "@/services";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "5");

    const articles = await likeService.getTopLikedArticles(limit);

    return NextResponse.json(
      {
        success: true,
        data: articles,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("GET /api/likes/top error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to fetch top liked articles",
      },
      { status: 500 }
    );
  }
}
