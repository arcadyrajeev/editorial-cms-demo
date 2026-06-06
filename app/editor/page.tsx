"use client";

import dynamic from "next/dynamic";

const BlockEditor = dynamic(() => import("@/components/BlockEditor"), {
  ssr: false,
});

export default function EditorWrapper() {
  return (
    <div className="min-h-screen bg-stone-50 p-10">
      <h1 className="poppins-regular max-w-4xl mx-auto text-4xl">
        Create your editorial content
      </h1>
      <BlockEditor />
    </div>
  );
}
