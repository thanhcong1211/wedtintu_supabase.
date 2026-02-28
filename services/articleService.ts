// services/articleService.ts
import { supabase } from "@/lib/supabase";
import {
  Article,
  ArticleWithCategory,
  CreateArticleDto,
  UpdateArticleDto,
  ArticleListResponse,
  ArticleFilter,
  Category,
} from "@/types";

export const articleService = {
  // Get all articles with pagination and filters
  async getArticles(filters?: ArticleFilter): Promise<ArticleListResponse> {
    try {
      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const offset = (page - 1) * limit;

      let query = supabase
        .from("articles")
        .select("*, category:categories(*)", { count: "exact" });

      // Apply filters
      if (filters?.is_published !== undefined) {
        query = query.eq("is_published", filters.is_published);
      }

      if (filters?.category_id) {
        query = query.eq("category_id", filters.category_id);
      }

      if (filters?.is_featured !== undefined) {
        query = query.eq("is_featured", filters.is_featured);
      }

      if (filters?.search) {
        query = query.or(
          `title.ilike.%${filters.search}%,content.ilike.%${filters.search}%,excerpt.ilike.%${filters.search}%`
        );
      }

      // Apply sorting
      if (filters?.sort === "popular") {
        query = query.order("like_count", { ascending: false });
      } else if (filters?.sort === "mostViewed") {
        query = query.order("view_count", { ascending: false });
      } else {
        query = query.order("published_at", { ascending: false, nullsFirst: false });
      }

      query = query.range(offset, offset + limit - 1);

      const { data, error, count } = await query;

      if (error) throw error;

      return {
        data: data || [],
        total: count || 0,
        page,
        limit,
        totalPages: Math.ceil((count || 0) / limit),
      };
    } catch (error) {
      console.error("Error fetching articles:", error);
      throw error;
    }
  },

  // Get single article by slug
  async getArticleBySlug(slug: string): Promise<ArticleWithCategory | null> {
    try {
      const { data, error } = await supabase
        .from("articles")
        .select(`*, category:categories(*), article_tags(tag:tags(*))`)
        .eq("slug", slug)
        .eq("is_published", true)
        .single();

      if (error) {
        if (error.code === "PGRST116") return null; // No results
        throw error;
      }

      // Increment view count
      if (data) {
        await articleService.incrementViewCount(data.id);
      }

      return data;
    } catch (error) {
      console.error("Error fetching article:", error);
      throw error;
    }
  },

  // Get article by ID
  async getArticleById(id: string): Promise<ArticleWithCategory | null> {
    try {
      const { data, error } = await supabase
        .from("articles")
        .select(`*, category:categories(*), article_tags(tag:tags(*))`)
        .eq("id", id)
        .single();

      if (error) {
        if (error.code === "PGRST116") return null;
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error fetching article:", error);
      throw error;
    }
  },

  // Create new article
  async createArticle(data: CreateArticleDto): Promise<Article> {
    try {
      const { title, content, excerpt, featured_image, category_id, is_published, is_featured, seo_title, seo_description, seo_keywords, tag_ids } = data;

      // Generate slug from title
      const slug = title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_]+/g, "-")
        .replace(/^-+|-+$/g, "");

      const { data: article, error } = await supabase
        .from("articles")
        .insert({
          title,
          slug,
          content,
          excerpt,
          featured_image,
          category_id,
          is_published,
          is_featured,
          seo_title,
          seo_description,
          seo_keywords,
          published_at: is_published ? new Date().toISOString() : null,
        })
        .select()
        .single();

      if (error) throw error;

      // Add tags if provided
      if (tag_ids && tag_ids.length > 0) {
        const articleTags = tag_ids.map((tag_id) => ({
          article_id: article.id,
          tag_id,
        }));

        const { error: tagError } = await supabase
          .from("article_tags")
          .insert(articleTags);

        if (tagError) throw tagError;
      }

      return article;
    } catch (error) {
      console.error("Error creating article:", error);
      throw error;
    }
  },

  // Update article
  async updateArticle(id: string, data: Partial<CreateArticleDto>): Promise<Article> {
    try {
      const updateData: any = { ...data };

      // Update slug if title changed
      if (data.title) {
        updateData.slug = data.title
          .toLowerCase()
          .trim()
          .replace(/[^\w\s-]/g, "")
          .replace(/[\s_]+/g, "-")
          .replace(/^-+|-+$/g, "");
      }

      const { data: article, error } = await supabase
        .from("articles")
        .update(updateData)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;

      return article;
    } catch (error) {
      console.error("Error updating article:", error);
      throw error;
    }
  },

  // Delete article
  async deleteArticle(id: string): Promise<void> {
    try {
      const { error } = await supabase.from("articles").delete().eq("id", id);

      if (error) throw error;
    } catch (error) {
      console.error("Error deleting article:", error);
      throw error;
    }
  },

  // Increment view count
  async incrementViewCount(id: string): Promise<void> {
    try {
      const { data: article } = await supabase
        .from("articles")
        .select("view_count")
        .eq("id", id)
        .single();

      if (article) {
        await supabase
          .from("articles")
          .update({ view_count: (article.view_count || 0) + 1 })
          .eq("id", id);
      }
    } catch (error) {
      console.error("Error incrementing view count:", error);
    }
  },

  // Get featured articles
  async getFeaturedArticles(limit: number = 5): Promise<ArticleWithCategory[]> {
    try {
      console.log("=== getFeaturedArticles START ===");
      
      const { data, error } = await supabase
        .from("articles")
        .select("id, title, slug, excerpt, featured_image, category:categories(id, name)")
        .eq("is_featured", true)
        .eq("is_published", true)
        .order("published_at", { ascending: false })
        .limit(limit);

      console.log("Query result:", { data, error });

      if (error) {
        console.error("Supabase error:", error);
        return [];
      }

      console.log("Featured articles count:", data?.length || 0);
      return (data as ArticleWithCategory[]) || [];
    } catch (error) {
      console.error("Error fetching featured articles:", error);
      return [];
    }
  },

  // Search articles
  async searchArticles(query: string): Promise<Article[]> {
    try {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("is_published", true)
        .or(
          `title.ilike.%${query}%,content.ilike.%${query}%,excerpt.ilike.%${query}%`
        )
        .limit(20);

      if (error) throw error;

      return data || [];
    } catch (error) {
      console.error("Error searching articles:", error);
      throw error;
    }
  },
};
