// hooks/useArticles.ts
"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { articleService } from "@/services";
import { Article, ArticleFilter, CreateArticleDto, UpdateArticleDto } from "@/types";

const ARTICLES_QUERY_KEY = ["articles"] as const;

export function useArticles(filters?: ArticleFilter) {
  return useQuery({
    queryKey: [...ARTICLES_QUERY_KEY, filters],
    queryFn: () => articleService.getArticles(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useFeaturedArticles() {
  return useQuery({
    queryKey: [...ARTICLES_QUERY_KEY, "featured"],
    queryFn: () => articleService.getFeaturedArticles(),
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useArticleBySlug(slug: string) {
  return useQuery({
    queryKey: [...ARTICLES_QUERY_KEY, slug],
    queryFn: () => articleService.getArticleBySlug(slug),
    enabled: !!slug,
  });
}

export function useArticleById(id: string) {
  return useQuery({
    queryKey: [...ARTICLES_QUERY_KEY, id],
    queryFn: () => articleService.getArticleById(id),
    enabled: !!id,
  });
}

export function useCreateArticle() {
  const queryClient = useQueryClient();

  return useMutation<Article, Error, CreateArticleDto>({
    mutationFn: (data: CreateArticleDto) => articleService.createArticle(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ARTICLES_QUERY_KEY });
    },
  });
}

export function useUpdateArticle() {
  const queryClient = useQueryClient();

  return useMutation<Article, Error, UpdateArticleDto>({
    mutationFn: (data: UpdateArticleDto) => {
      const { id, ...rest } = data;
      return articleService.updateArticle(id, rest);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ARTICLES_QUERY_KEY });
    },
  });
}

export function useDeleteArticle() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: (id: string) => articleService.deleteArticle(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ARTICLES_QUERY_KEY });
    },
  });
}

export function useSearchArticles(query: string) {
  return useQuery({
    queryKey: [...ARTICLES_QUERY_KEY, "search", query],
    queryFn: () => articleService.searchArticles(query),
    enabled: !!query && query.length > 2,
    staleTime: 5 * 60 * 1000,
  });
}
