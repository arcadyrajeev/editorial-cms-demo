import Link from "next/link";

import ArticleCard from "@/components/ArticleCard";

import { supabase } from "@/lib/supabase";

import type { Article } from "@/types/article";

export default async function ArticlesPage() {
  const { data: articles, error } = await supabase
    .from("articles")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    return <div className="p-20">Failed to load articles.</div>;
  }

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Navigation */}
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
              className="dm-sans text-xs uppercase tracking-[0.2em] text-stone-950"
            >
              Articles
            </Link>
          </div>

          {/* Right */}
          <div className="dm-sans text-xs uppercase tracking-[0.2em] text-stone-400">
            Editorial Archive
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="dm-sans mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
            Editorial Archive
          </p>

          <h1 className="poppins-regular max-w-4xl text-5xl leading-[0.9] tracking-tight text-stone-950 md:text-7xl">
            Structured stories rendered into immersive editorial experiences.
          </h1>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2">
          {(articles as Article[]).map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>
    </main>
  );
}
