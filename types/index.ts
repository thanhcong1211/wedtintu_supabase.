// types/index.ts - Main types file
export * from './article';
export * from './category';
export * from './tag';
export * from './comment';
export * from './like';
export * from './user';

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

export interface CommentFilter {
  article_id?: string;
  is_approved?: boolean;
  page?: number;
  limit?: number;
}

export interface CommentResponse {
  data: Comment[];
  total: number;
}
