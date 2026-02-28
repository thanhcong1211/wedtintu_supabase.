// types/like.ts
export interface Like {
  id: string;
  article_id: string;
  user_id: string | null;
  user_email: string;
  created_at: string;
}

export interface CreateLikeDto {
  article_id: string;
  user_email: string;
}
