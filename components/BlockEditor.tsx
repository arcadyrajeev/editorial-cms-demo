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

import type { EditorBlock } from "@/types/editor";

import ImagePresetToolbar from "./ImagePresetToolbar";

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

export default function BlockEditor() {
  const [title, setTitle] = useState("");

  const [coverImage, setCoverImage] = useState("");

  const [isSaving, setIsSaving] = useState(false);

  const editor = useCreateBlockNote({
    initialContent: [
      {
        type: "paragraph",

        content: [
          {
            type: "text",

            text: "Start writing your editorial story...",

            styles: {},
          },
        ],
      },
    ],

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

  async function saveArticle() {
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

      console.log("BLOCKS:", blocks);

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

      const articleData = {
        title,

        slug,

        excerpt,

        cover_image: coverImage,

        theme: "editorial",

        content: blocks,

        published: false,
      };

      console.log("ARTICLE DATA:", articleData);

      const { data, error } = await supabase
        .from("articles")
        .insert([articleData])
        .select();

      if (error) {
        console.error("SAVE ERROR:", error);

        alert("Failed to save article");

        return;
      }

      console.log("SAVED:", data);

      alert("Article saved successfully");

      setTitle("");

      setCoverImage("");
    } catch (error) {
      console.error("SAVE FAILED:", error);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-stone-50 p-10">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        {/* Cover Image */}
        <div className="border-b border-stone-200">
          {coverImage ? (
            <div className="relative h-[420px] w-full">
              <Image
                src={coverImage}
                alt="Cover image"
                fill
                className="object-cover"
              />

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

              <div className="text-sm text-stone-500">
                Recommended: 1600×900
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
            placeholder="Article title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="poppins-regular w-full border-none bg-transparent text-5xl font-black outline-none placeholder:text-stone-300"
          />
        </div>

        {/* Editor */}
        <div className="p-10">
          <BlockNoteView
            editor={editor}
            theme="light"
            formattingToolbar={false}
            onChange={() => {
              console.log(editor.document);
            }}
          >
            <FormattingToolbarController
              formattingToolbar={CustomFormattingToolbar}
            />
          </BlockNoteView>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-stone-200 p-6">
          <p className="dm-sans text-sm uppercase tracking-[0.2em] text-stone-500">
            Markdown paste enabled
          </p>

          <button
            onClick={saveArticle}
            disabled={isSaving}
            className="dm-sans cursor-pointer rounded-lg bg-stone-950 px-6 py-3 text-sm font-medium uppercase tracking-wide text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSaving ? "Saving..." : "Save Article"}
          </button>
        </div>
      </div>
    </main>
  );
}
