// hooks/useLikes.ts
"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { likeService } from "@/services";
import { CreateLikeDto } from "@/types";

const LIKES_QUERY_KEY = ["likes"];
const TOP_LIKED_ARTICLES_KEY = ["articles", "topLiked"];

export function useIsArticleLiked(articleId: string, userEmail: string) {
  return useQuery({
    queryKey: [...LIKES_QUERY_KEY, articleId, userEmail],
    queryFn: () => likeService.isArticleLiked(articleId, userEmail),
    enabled: !!articleId && !!userEmail,
  });
}

export function useLikeCount(articleId: string) {
  return useQuery({
    queryKey: [...LIKES_QUERY_KEY, "count", articleId],
    queryFn: () => likeService.getLikeCount(articleId),
    enabled: !!articleId,
    staleTime: 1 * 60 * 1000,
  });
}

export function useAddLike() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateLikeDto) => likeService.addLike(data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: [...LIKES_QUERY_KEY, data.article_id],
      });
    },
  });
}

export function useRemoveLike() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ articleId, userEmail }: { articleId: string; userEmail: string }) =>
      likeService.removeLike(articleId, userEmail),
    onSuccess: (_, { articleId }) => {
      queryClient.invalidateQueries({
        queryKey: [...LIKES_QUERY_KEY, articleId],
      });
    },
  });
}

export function useTopLikedArticles(limit?: number) {
  return useQuery({
    queryKey: [...TOP_LIKED_ARTICLES_KEY, limit],
    queryFn: () => likeService.getTopLikedArticles(limit),
    staleTime: 10 * 60 * 1000,
  });
}
