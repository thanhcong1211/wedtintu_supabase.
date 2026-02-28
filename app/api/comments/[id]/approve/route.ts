// app/api/comments/[id]/approve/route.ts
import { NextRequest, NextResponse } from "next/server";
import { commentService } from "@/services";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const comment = await commentService.approveComment(params.id);

    return NextResponse.json(
      {
        success: true,
        data: comment,
        message: "Comment approved successfully",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("POST /api/comments/[id]/approve error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to approve comment",
      },
      { status: 500 }
    );
  }
}
