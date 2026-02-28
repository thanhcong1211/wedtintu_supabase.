// types/comment.ts
export interface Comment {
  id: string;
  article_id: string;
  user_id: string | null;
  author_name: string;
  author_email: string;
  content: string;
  is_approved: boolean;
  parent_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface CommentWithReplies extends Comment {
  replies?: CommentWithReplies[];
}

export interface CreateCommentDto {
  article_id: string;
  author_name: string;
  author_email: string;
  content: string;
  parent_id?: string;
}

export interface UpdateCommentDto {
  id: string;
  content?: string;
  is_approved?: boolean;
}

export interface CommentFilter {
  article_id: string;
  is_approved?: boolean;
  page?: number;
  limit?: number;
}

export interface CommentListResponse {
  data: CommentWithReplies[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CommentResponse {
  data: Comment[];
  total: number;
}
