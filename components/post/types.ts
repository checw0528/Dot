import type { ContentNode } from './content';

export type ActionResult<T extends object = object> =
  | ({ ok: true } & T)
  | {
      ok: false;
      message: string;
      fieldErrors?: Record<string, string[] | undefined>;
      postId?: number;
    };

export type PostVisibility = 'public' | 'private';

export type Option = { id: number; name: string };
export type ToolOption = Option & { categoryIds: number[] };
export type PostFormOptions = {
  categories: Option[];
  workTypes: Option[];
  tools: ToolOption[];
};

export type DraftSummary = { id: number; title: string | null; updatedAt: string };
export type PostImage = { id: string; name: string; size: number };

export type PostFormValues = {
  title: string;
  categoryId: number | null;
  workTypeId: number | null;
  content: ContentNode | null;
  visibility: PostVisibility;
  toolIds: number[];
  customTools: string[];
  thumbnailImageId: string | null;
};

export type EditablePost = {
  id: number;
  isPublished: boolean;
  updatedAt: string;
  values: PostFormValues;
  images: PostImage[];
};
