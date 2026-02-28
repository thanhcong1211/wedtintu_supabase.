// services/commentService.ts
import { supabase } from "@/lib/supabase";
import { CommentFilter, Comment, CommentResponse } from "@/types";

export const commentService = {
  // Get comments for article
  async getComments(filters: CommentFilter): Promise<CommentResponse> {
    const { article_id, is_approved, page = 1, limit = 10 } = filters;

    const offset = (page - 1) * limit;

    let query = supabase
      .from("comments")
      .select("*", { count: "exact" });

    if (article_id) {
      query = query.eq("article_id", article_id);
    }

    if (is_approved !== undefined) {
      query = query.eq("is_approved", is_approved);
    }

    const { data, count, error } = await query
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return {
      data: (data as Comment[]) || [],
      total: count || 0,
    };
  },

  // Create comment
  async createComment(data: CreateCommentDto): Promise<Comment> {
    try {
      const { data: comment, error } = await supabase
        .from("comments")
        .insert({
          ...data,
          is_approved: false, // Comments need approval by default
        })
        .select()
        .single();

      if (error) throw error;

      return comment;
    } catch (error) {
      console.error("Error creating comment:", error);
      throw error;
    }
  },

  // Update comment
  async updateComment(id: string, data: Partial<UpdateCommentDto>): Promise<Comment> {
    try {
      const { data: comment, error } = await supabase
        .from("comments")
        .update(data)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;

      return comment;
    } catch (error) {
      console.error("Error updating comment:", error);
      throw error;
    }
  },

  // Delete comment
  async deleteComment(id: string): Promise<void> {
    try {
      const { error } = await supabase.from("comments").delete().eq("id", id);

      if (error) throw error;
    } catch (error) {
      console.error("Error deleting comment:", error);
      throw error;
    }
  },

  // Approve comment
  async approveComment(id: string): Promise<Comment> {
    try {
      const { data: comment, error } = await supabase
        .from("comments")
        .update({ is_approved: true })
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;

      return comment;
    } catch (error) {
      console.error("Error approving comment:", error);
      throw error;
    }
  },

  // Reject comment
  async rejectComment(id: string): Promise<void> {
    try {
      const { error } = await supabase.from("comments").delete().eq("id", id);

      if (error) throw error;
    } catch (error) {
      console.error("Error rejecting comment:", error);
      throw error;
    }
  },

  // Get unapproved comments count
  async getUnapprovedCommentsCount(): Promise<number> {
    try {
      const { count, error } = await supabase
        .from("comments")
        .select("*", { count: "exact" })
        .eq("is_approved", false);

      if (error) throw error;

      return count || 0;
    } catch (error) {
      console.error("Error fetching unapproved comments count:", error);
      throw error;
    }
  },
};
