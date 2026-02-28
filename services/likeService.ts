// services/likeService.ts
import { supabase } from "@/lib/supabase";
import { Like, CreateLikeDto } from "@/types";

export const likeService = {
  // Check if article is liked by user
  async isArticleLiked(articleId: string, userEmail: string): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .from("likes")
        .select("id")
        .eq("article_id", articleId)
        .eq("user_email", userEmail)
        .single();

      if (error) {
        if (error.code === "PGRST116") return false;
        throw error;
      }

      return !!data;
    } catch (error) {
      console.error("Error checking like:", error);
      throw error;
    }
  },

  // Get like count for article
  async getLikeCount(articleId: string): Promise<number> {
    try {
      const { count, error } = await supabase
        .from("likes")
        .select("id", { count: "exact" })
        .eq("article_id", articleId);

      if (error) throw error;

      return count || 0;
    } catch (error) {
      console.error("Error getting like count:", error);
      throw error;
    }
  },

  // Add like
  async addLike(data: CreateLikeDto): Promise<Like> {
    try {
      // Check if already liked
      const isLiked = await likeService.isArticleLiked(
        data.article_id,
        data.user_email
      );

      if (isLiked) {
        throw new Error("Article already liked by this user");
      }

      const { data: like, error } = await supabase
        .from("likes")
        .insert(data)
        .select()
        .single();

      if (error) throw error;

      // Update like count in articles table
      const { data: article } = await supabase
        .from("articles")
        .select("like_count")
        .eq("id", data.article_id)
        .single();

      if (article) {
        await supabase
          .from("articles")
          .update({ like_count: (article.like_count || 0) + 1 })
          .eq("id", data.article_id);
      }

      return like;
    } catch (error) {
      console.error("Error adding like:", error);
      throw error;
    }
  },

  // Remove like
  async removeLike(articleId: string, userEmail: string): Promise<void> {
    try {
      const { error } = await supabase
        .from("likes")
        .delete()
        .eq("article_id", articleId)
        .eq("user_email", userEmail);

      if (error) throw error;

      // Update like count in articles table
      const { data: article } = await supabase
        .from("articles")
        .select("like_count")
        .eq("id", articleId)
        .single();

      if (article) {
        await supabase
          .from("articles")
          .update({ like_count: Math.max(0, (article.like_count || 1) - 1) })
          .eq("id", articleId);
      }
    } catch (error) {
      console.error("Error removing like:", error);
      throw error;
    }
  },

  // Get top liked articles
  async getTopLikedArticles(limit: number = 5): Promise<any[]> {
    try {
      const { data, error } = await supabase
        .from("articles")
        .select(`*, category:categories(*)`)
        .eq("is_published", true)
        .order("like_count", { ascending: false })
        .limit(limit);

      if (error) throw error;

      return data || [];
    } catch (error) {
      console.error("Error getting top liked articles:", error);
      throw error;
    }
  },
};
