// types/tag.ts
export interface Tag {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

export interface CreateTagDto {
  name: string;
  slug: string;
}

export interface UpdateTagDto extends Partial<CreateTagDto> {
  id: string;
}
