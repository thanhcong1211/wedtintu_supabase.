// app/api/comments/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { commentService } from "@/services";

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const comment = await commentService.updateComment(params.id, body);

    return NextResponse.json(
      {
        success: true,
        data: comment,
        message: "Comment updated successfully",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("PUT /api/comments/[id] error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to update comment",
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
    await commentService.deleteComment(params.id);

    return NextResponse.json(
      {
        success: true,
        message: "Comment deleted successfully",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("DELETE /api/comments/[id] error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to delete comment",
      },
      { status: 500 }
    );
  }
}
