// types/article.ts
import { Category, Tag } from "./index";

export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  featured_image: string | null;
  category_id: string;
  author_id: string | null;
  is_published: boolean;
  is_featured: boolean;
  view_count: number;
  like_count: number;
  comment_count: number;
  seo_title: string | null;
  seo_description: string | null;
  seo_keywords: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ArticleWithCategory extends Article {
  category: Category | null;
  tags: Tag[];
}

export interface CreateArticleDto {
  title: string;
  content: string;
  excerpt?: string;
  featured_image?: string;
  category_id: string;
  is_published?: boolean;
  is_featured?: boolean;
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
  tag_ids?: string[];
}

export interface UpdateArticleDto extends Partial<CreateArticleDto> {
  id: string;
}

export interface ArticleFilter {
  category_id?: string;
  is_published?: boolean;
  is_featured?: boolean;
  search?: string;
  page?: number;
  limit?: number;
  sort?: 'latest' | 'popular' | 'mostViewed';
}

export interface ArticleListResponse {
  data: ArticleWithCategory[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
