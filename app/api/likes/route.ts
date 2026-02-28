// app/api/likes/route.ts
import { NextRequest, NextResponse } from "next/server";
import { likeService } from "@/services";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const articleId = searchParams.get("articleId");
    const userEmail = searchParams.get("userEmail");

    if (!articleId) {
      return NextResponse.json(
        {
          success: false,
          error: "Article ID is required",
        },
        { status: 400 }
      );
    }

    if (userEmail) {
      const isLiked = await likeService.isArticleLiked(articleId, userEmail);
      return NextResponse.json(
        {
          success: true,
          data: { isLiked },
        },
        { status: 200 }
      );
    }

    const count = await likeService.getLikeCount(articleId);

    return NextResponse.json(
      {
        success: true,
        data: { count },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("GET /api/likes error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to fetch like data",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const like = await likeService.addLike(body);

    return NextResponse.json(
      {
        success: true,
        data: like,
        message: "Like added successfully",
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("POST /api/likes error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to add like",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const articleId = searchParams.get("articleId");
    const userEmail = searchParams.get("userEmail");

    if (!articleId || !userEmail) {
      return NextResponse.json(
        {
          success: false,
          error: "Article ID and user email are required",
        },
        { status: 400 }
      );
    }

    await likeService.removeLike(articleId, userEmail);

    return NextResponse.json(
      {
        success: true,
        message: "Like removed successfully",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("DELETE /api/likes error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to remove like",
      },
      { status: 500 }
    );
  }
}
