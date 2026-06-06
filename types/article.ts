import type { EditorBlock } from "./editor";

export interface Article {
  id: string;

  title: string;

  slug: string;

  excerpt?: string;

  cover_image?: string;

  theme?: string;

  content: EditorBlock[];

  published: boolean;

  created_at: string;

  updated_at: string;
}
