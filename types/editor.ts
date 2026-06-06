export interface TextContent {
  type: "text";

  text: string;

  styles: Record<string, unknown>;
}

export interface BlockProps {
  // Images
  url?: string;

  caption?: string;

  preset?: "inline" | "cinematicHero" | "fullBleed" | "galleryGrid";

  // Generic Styling
  textAlignment?: "left" | "center" | "right" | "justify";

  textColor?: string;

  backgroundColor?: string;

  level?: number;
}

export type BlockType =
  | "paragraph"
  | "heading"
  | "image"
  | "quote"
  | "bulletListItem"
  | "numberedListItem"
  | "codeBlock"
  | "divider";

export interface EditorBlock {
  id: string;

  type: BlockType;

  props?: BlockProps;

  content?: TextContent[];

  children?: EditorBlock[];
}
