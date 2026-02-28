// app/api/articles/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { articleService } from "@/services";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const article = await articleService.getArticleById(params.id);

    if (!article) {
      return NextResponse.json(
        {
          success: false,
          error: "Article not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: article,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("GET /api/articles/[id] error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to fetch article",
      },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const article = await articleService.updateArticle(params.id, body);

    return NextResponse.json(
      {
        success: true,
        data: article,
        message: "Article updated successfully",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("PUT /api/articles/[id] error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to update article",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await articleService.deleteArticle(params.id);

    return NextResponse.json(
      {
        success: true,
        message: "Article deleted successfully",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("DELETE /api/articles/[id] error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to delete article",
      },
      { status: 500 }
    );
  }
}
