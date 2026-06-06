import Link from "next/link";
import { notFound } from "next/navigation";

import { supabase } from "@/lib/supabase";

import EditorialRenderer from "@/components/EditorialRenderer";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ArticlePage({ params }: Props) {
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
    <main className="min-h-screen bg-stone-50">
      {/* Top Navigation */}
      <div className="sticky top-0 z-50 border-b border-stone-200 bg-stone-50/80 backdrop-blur-xl">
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
              className="dm-sans text-xs uppercase tracking-[0.2em] text-stone-500 transition hover:text-stone-950"
            >
              Articles
            </Link>
          </div>

          {/* Right */}
          <div className="dm-sans text-xs uppercase tracking-[0.2em] text-stone-400">
            Editorial Story
          </div>
        </div>
      </div>

      <EditorialRenderer article={article} />
    </main>
  );
}
