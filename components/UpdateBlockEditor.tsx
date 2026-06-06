"use client";

import { useState } from "react";

import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";

import Image from "next/image";

import { BlockNoteView } from "@blocknote/mantine";

import {
  useCreateBlockNote,
  BasicTextStyleButton,
  BlockTypeSelect,
  ColorStyleButton,
  CreateLinkButton,
  FileCaptionButton,
  FileReplaceButton,
  FormattingToolbar,
  FormattingToolbarController,
  NestBlockButton,
  TextAlignButton,
  UnnestBlockButton,
} from "@blocknote/react";

import { uploadImage } from "@/lib/uploadImage";
import { supabase } from "@/lib/supabase";

import type { Article } from "@/types/article";
import type { EditorBlock } from "@/types/editor";

import ImagePresetToolbar from "./ImagePresetToolbar";

interface Props {
  article: Article;
}

const CustomFormattingToolbar = () => (
  <FormattingToolbar>
    <BlockTypeSelect />

    <FileCaptionButton />
    <FileReplaceButton />

    <BasicTextStyleButton basicTextStyle={"bold"} />
    <BasicTextStyleButton basicTextStyle={"italic"} />
    <BasicTextStyleButton basicTextStyle={"underline"} />
    <BasicTextStyleButton basicTextStyle={"strike"} />
    <BasicTextStyleButton basicTextStyle={"code"} />

    <TextAlignButton textAlignment={"left"} />
    <TextAlignButton textAlignment={"center"} />
    <TextAlignButton textAlignment={"right"} />

    <ColorStyleButton />

    <NestBlockButton />
    <UnnestBlockButton />

    <CreateLinkButton />

    <ImagePresetToolbar />
  </FormattingToolbar>
);

export default function UpdateBlockEditor({ article }: Props) {
  const [title, setTitle] = useState(article.title);

  const [coverImage, setCoverImage] = useState(article.cover_image || "");

  const [isSaving, setIsSaving] = useState(false);

  const editor = useCreateBlockNote({
    initialContent: article.content as EditorBlock[],

    uploadFile: async (file) => {
      return await uploadImage(file);
    },

    pasteHandler: ({ event, editor, defaultPasteHandler }) => {
      const markdown =
        event.clipboardData?.getData("text/markdown") ||
        event.clipboardData?.getData("text/plain");

      if (!markdown?.trim()) {
        return defaultPasteHandler();
      }

      const normalizedMarkdown = markdown.replace(
        /([^\n])\n(-\s)/g,
        "$1\n\n$2",
      );

      (async () => {
        try {
          const blocks =
            await editor.tryParseMarkdownToBlocks(normalizedMarkdown);

          editor.insertBlocks(
            blocks,
            editor.getTextCursorPosition().block,
            "after",
          );
        } catch (error) {
          console.error("MARKDOWN PARSE FAILED:", error);
        }
      })();

      return true;
    },
  });

  async function handleCoverUpload(file: File) {
    try {
      const uploadedUrl = await uploadImage(file);

      setCoverImage(uploadedUrl);
    } catch (error) {
      console.error("COVER UPLOAD FAILED:", error);
    }
  }

  async function updateArticle() {
    try {
      if (!title.trim()) {
        alert("Article title is required");

        return;
      }

      if (!coverImage) {
        alert("Cover image is mandatory");

        return;
      }

      setIsSaving(true);

      const blocks = editor.document as EditorBlock[];

      const slug = title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");

      const firstParagraph = blocks.find((block) => block.type === "paragraph");

      const excerpt =
        firstParagraph?.content
          ?.map((item) => item.text || "")
          .join("")
          .slice(0, 180) || "";

      const updatedArticle = {
        title,

        slug,

        excerpt,

        cover_image: coverImage,

        theme: "editorial",

        content: blocks,
      };

      const { data, error } = await supabase
        .from("articles")
        .update(updatedArticle)
        .eq("id", article.id)
        .select();

      if (error) {
        console.error("UPDATE ERROR:", error);

        alert("Failed to update article");

        return;
      }

      console.log("UPDATED:", data);

      alert("Article updated successfully");
    } catch (error) {
      console.error("UPDATE FAILED:", error);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-stone-50 p-10">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        {/* Cover */}
        <div className="border-b border-stone-200">
          {coverImage ? (
            <div className="relative h-[420px] w-full">
              <Image
                src={coverImage}
                alt="Cover image"
                fill
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/0" />

              <button
                onClick={() => setCoverImage("")}
                className="dm-sans absolute top-6 right-6 rounded-full bg-black/70 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white backdrop-blur-md transition hover:bg-black"
              >
                Remove
              </button>
            </div>
          ) : (
            <label className="flex h-[320px] cursor-pointer flex-col items-center justify-center gap-4 bg-stone-100 transition hover:bg-stone-200">
              <div className="dm-sans text-xs uppercase tracking-[0.3em] text-stone-500">
                Cover Image
              </div>

              <div className="poppins-regular text-2xl text-stone-900">
                Upload Editorial Cover
              </div>

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];

                  if (!file) return;

                  await handleCoverUpload(file);
                }}
              />
            </label>
          )}
        </div>

        {/* Title */}
        <div className="border-b border-stone-200 p-6">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="poppins-regular w-full border-none bg-transparent text-5xl font-black outline-none"
          />
        </div>

        {/* Editor */}
        <div className="p-10">
          <BlockNoteView
            editor={editor}
            theme="light"
            formattingToolbar={false}
          >
            <FormattingToolbarController
              formattingToolbar={CustomFormattingToolbar}
            />
          </BlockNoteView>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-stone-200 p-6">
          <p className="dm-sans text-sm uppercase tracking-[0.2em] text-stone-500">
            Editing existing article
          </p>

          <button
            onClick={updateArticle}
            disabled={isSaving}
            className="dm-sans cursor-pointer rounded-lg bg-stone-950 px-6 py-3 text-sm font-medium uppercase tracking-wide text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSaving ? "Updating..." : "Update Article"}
          </button>
        </div>
      </div>
    </main>
  );
}
