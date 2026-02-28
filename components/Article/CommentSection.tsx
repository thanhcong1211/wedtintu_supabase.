"use client";

import { useState } from "react";
import { useComments, useCreateComment } from "@/hooks";
import CommentList from "./CommentList";
import CommentForm from "./CommentForm";

interface CommentSectionProps {
  articleId: string;
}

export default function CommentSection({ articleId }: CommentSectionProps) {
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useComments({
    article_id: articleId,
    is_approved: true,
    page: page,
    limit: 10,
  });

  const createCommentMutation = useCreateComment();

  const handleSubmitComment = (values: {
    name: string;
    email: string;
    content: string;
  }) => {
    createCommentMutation.mutate(
      {
        article_id: articleId,
        author_name: values.name,
        author_email: values.email,
        content: values.content,
      },
      {
        onSuccess: () => {
          alert("Bình luận của bạn đã được gửi! Chờ phê duyệt.");
          setPage(1);
        },
        onError: () => {
          alert("Lỗi khi gửi bình luận. Vui lòng thử lại.");
        },
      }
    );
  };

  const totalPages = data ? Math.ceil((data.total || 0) / 10) : 0;

  return (
    <section className="py-8">
      <h2 className="text-2xl font-bold mb-6">Bình luận ({data?.total || 0})</h2>

      <CommentForm
        onSubmit={handleSubmitComment}
        isLoading={createCommentMutation.isPending}
      />

      {error && (
        <div className="mt-4 p-4 bg-red-100 text-red-700 rounded">
          Lỗi tải bình luận. Vui lòng thử lại.
        </div>
      )}

      {isLoading ? (
        <div className="mt-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="mb-4 bg-gray-200 rounded h-20 animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          <CommentList comments={Array.isArray(data?.data) ? data.data : []} />

          {totalPages > 1 && (
            <div className="mt-8 flex justify-center gap-4">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
              >
                Trước
              </button>
              <span className="py-2">
                Trang {page} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
              >
                Sau
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
