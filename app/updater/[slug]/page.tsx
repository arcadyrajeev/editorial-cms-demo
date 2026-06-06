import dynamic from "next/dynamic";

import { notFound } from "next/navigation";

import { supabase } from "@/lib/supabase";

import UpdateBlockEditor from "@/components/UpdateBlockEditor";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function EditorWrapper({ params }: Props) {
  const { slug } = await params;

  const { data: article, error } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !article) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-stone-50 p-10">
      <h1 className="poppins-regular mx-auto max-w-4xl text-4xl">
        Update your editorial article
      </h1>

      <div className="mt-10">
        <UpdateBlockEditor article={article} />
      </div>
    </div>
  );
}
