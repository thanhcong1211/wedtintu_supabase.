// hooks/useComments.ts
"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { commentService } from "@/services";
import { Comment, CommentFilter, CommentResponse } from "@/types";

const COMMENTS_QUERY_KEY = ["comments"];

export function useComments(filters: CommentFilter) {
  return useQuery({
    queryKey: [...COMMENTS_QUERY_KEY, filters],
    queryFn: () => commentService.getComments(filters),
    enabled: !!filters.article_id,
    staleTime: 1 * 60 * 1000, // 1 minute
  });
}

export function useCreateComment() {
  const queryClient = useQueryClient();

  return useMutation<Comment, Error, {
    article_id: string;
    author_name: string;
    author_email: string;
    content: string;
  }>({
    mutationFn: (data) => commentService.createComment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: COMMENTS_QUERY_KEY });
    },
  });
}

export function useUpdateComment() {
  const queryClient = useQueryClient();

  return useMutation<Comment, Error, { id: string; data: Partial<Comment> }>({
    mutationFn: ({ id, data }) => commentService.updateComment(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: COMMENTS_QUERY_KEY });
    },
  });
}

export function useDeleteComment() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: (id: string) => commentService.deleteComment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: COMMENTS_QUERY_KEY });
    },
  });
}

export function useApproveComment() {
  const queryClient = useQueryClient();

  return useMutation<Comment, Error, string>({
    mutationFn: (id: string) => commentService.approveComment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: COMMENTS_QUERY_KEY });
    },
  });
}

export function useUnapprovedCommentsCount() {
  return useQuery({
    queryKey: [...COMMENTS_QUERY_KEY, "unapproved"],
    queryFn: () => commentService.getUnapprovedCommentsCount(),
    staleTime: 1 * 60 * 1000,
  });
}
