// components/Article/LikeButton.tsx
"use client";

import { useState, useEffect } from "react";
import { useAddLike, useRemoveLike, useIsArticleLiked } from "@/hooks";

interface LikeButtonProps {
  articleId: string;
  initialLikeCount: number;
}

export default function LikeButton({ articleId, initialLikeCount }: LikeButtonProps) {
  const [userEmail, setUserEmail] = useState("");
  const [likeCount, setLikeCount] = useState(initialLikeCount);

  const { data: isLiked = false } = useIsArticleLiked(articleId, userEmail);
  const addLikeMutation = useAddLike();
  const removeLikeMutation = useRemoveLike();

  useEffect(() => {
    // Get user email from localStorage or prompt
    const stored = localStorage.getItem("userEmail");
    if (stored) {
      setUserEmail(stored);
    }
  }, []);

  const handleLike = async () => {
    if (!userEmail) {
      const email = prompt("Nhập email của bạn để thích bài viết:");
      if (email) {
        localStorage.setItem("userEmail", email);
        setUserEmail(email);
      }
      return;
    }

    if (isLiked) {
      await removeLikeMutation.mutateAsync({ articleId, userEmail });
      setLikeCount(Math.max(0, likeCount - 1));
    } else {
      await addLikeMutation.mutateAsync({
        article_id: articleId,
        user_email: userEmail,
      });
      setLikeCount(likeCount + 1);
    }
  };

  return (
    <button
      onClick={handleLike}
      disabled={addLikeMutation.isPending || removeLikeMutation.isPending}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors
        ${
          isLiked
            ? "bg-red-100 text-red-600 hover:bg-red-200"
            : "bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600"
        }
        disabled:opacity-50 disabled:cursor-not-allowed
      `}
    >
      <span className="text-xl">❤️</span>
      <span>Yêu thích ({likeCount})</span>
    </button>
  );
}
