import Image from "next/image";
import Link from "next/link";

import { RiPencilLine } from "react-icons/ri";

import type { Article } from "@/types/article";

interface Props {
  article: Article;
}

export default function ArticleCard({ article }: Props) {
  return (
    <article className="group relative overflow-hidden border border-stone-200 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
      {/* Edit Button */}
      <Link
        href={`/updater/${article.slug}`}
        className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-black group-hover:opacity-100"
      >
        <RiPencilLine size={18} />
      </Link>

      {/* Main Link */}
      <Link href={`/articles/${article.slug}`} className="block">
        {/* Image */}
        {article.cover_image && (
          <div className="relative overflow-hidden">
            <Image
              src={article.cover_image}
              alt={article.title}
              width={1200}
              height={800}
              className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0 opacity-0 transition duration-500 group-hover:opacity-100" />
          </div>
        )}

        {/* Content */}
        <div className="p-8">
          <p className="dm-sans mb-4 text-xs font-medium uppercase tracking-[0.3em] text-stone-500">
            Editorial Story
          </p>

          <h2 className="poppins-medium text-3xl leading-tight tracking-tight text-stone-950">
            {article.title}
          </h2>

          {article.excerpt && (
            <p className="mt-6 text-lg leading-relaxed text-stone-600">
              {article.excerpt}
            </p>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-stone-200 pt-6">
            <span className="text-sm text-stone-500">
              {new Date(article.created_at).toLocaleDateString()}
            </span>

            <span className="text-sm uppercase tracking-wider text-stone-900">
              Read Story
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
