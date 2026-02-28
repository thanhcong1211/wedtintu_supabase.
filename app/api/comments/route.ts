// app/api/comments/route.ts
import { NextRequest, NextResponse } from "next/server";
import { commentService } from "@/services";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const filters = {
      article_id: searchParams.get("articleId") || "",
      is_approved: searchParams.get("approved")
        ? searchParams.get("approved") === "true"
        : undefined,
      page: parseInt(searchParams.get("page") || "1"),
      limit: parseInt(searchParams.get("limit") || "10"),
    };

    if (!filters.article_id) {
      return NextResponse.json(
        {
          success: false,
          error: "Article ID is required",
        },
        { status: 400 }
      );
    }

    const result = await commentService.getComments(filters);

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
    console.error("GET /api/comments error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to fetch comments",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const comment = await commentService.createComment(body);

    return NextResponse.json(
      {
        success: true,
        data: comment,
        message: "Comment created successfully. It will be displayed after approval.",
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("POST /api/comments error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to create comment",
      },
      { status: 500 }
    );
  }
}
