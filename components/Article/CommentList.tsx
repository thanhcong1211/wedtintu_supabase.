"use client";

import { Comment } from "@/types";

interface CommentListProps {
  comments: Comment[];
}

export default function CommentList({ comments }: CommentListProps) {
  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <div key={comment.id} className="p-4 border rounded">
          <p className="font-bold">{comment.author_name}</p>
          <p className="text-sm text-gray-500">{new Date(comment.created_at).toLocaleDateString("vi-VN")}</p>
          <p className="mt-2">{comment.content}</p>
        </div>
      ))}
    </div>
  );
}
