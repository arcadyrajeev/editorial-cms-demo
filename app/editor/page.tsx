"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

const BlockEditor = dynamic(() => import("@/components/BlockEditor"), {
  ssr: false,
});

export default function EditorWrapper() {
  return (
    <div className="min-h-screen bg-stone-50 ">
      {/* Navigation */}
      <div className="sticky mb-10 top-0 z-50 border-b border-stone-200 bg-stone-50/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* Left */}
          <Link
            href="/"
            className="dm-sans text-xs uppercase tracking-[0.2em] text-stone-500 transition hover:text-stone-950"
          >
            Home
          </Link>

          {/* Center */}
          <div className="hidden items-center gap-6 md:flex">
            <Link
              href="/editor"
              className="dm-sans text-xs uppercase tracking-[0.2em] text-stone-500 transition hover:text-stone-950"
            >
              Editor
            </Link>

            <Link
              href="/articles"
              className="dm-sans text-xs uppercase tracking-[0.2em] text-stone-950"
            >
              Articles
            </Link>
          </div>

          {/* Right */}
          <div className="dm-sans text-xs uppercase tracking-[0.2em] text-stone-400">
            Article Creator
          </div>
        </div>
      </div>
      <h1 className="poppins-regular max-w-4xl mx-auto text-4xl">
        Create your editorial content
      </h1>
      <BlockEditor />
    </div>
  );
}
