import Image from "next/image";

import Link from "next/link";

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-stone-200 bg-stone-50">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-2 lg:px-12">
        {/* Left Content */}
        <div className="flex flex-col justify-center">
          <p className="mb-6 text-xs dm-sans font-semibold uppercase tracking-[0.3em] text-stone-500">
            Editorial CMS Experiment
          </p>

          <h1 className="max-w-3xl text-5xl poppins-regular leading-[0.9] tracking-tight text-stone-950 md:text-[5.5rem]">
            Structured storytelling for cinematic editorial experiences.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-stone-600 md:text-xl">
            A rich text editorial engine that transforms semantic content blocks
            into immersive magazine-style layouts.
          </p>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/editor"
              className="border border-stone-950 bg-stone-950 px-6 py-3 text-sm uppercase tracking-wider text-white transition hover:bg-stone-800"
            >
              Open Editor
            </Link>

            <Link
              href="/articles"
              className="border border-stone-300 px-6 py-3 text-sm uppercase tracking-wider text-stone-700 transition hover:border-stone-950 hover:text-stone-950"
            >
              Explore Articles
            </Link>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative flex items-center justify-center">
          {/* Main Editorial Card */}
          <div className="relative aspect-[3/4] w-full max-w-xl overflow-hidden border border-stone-200 bg-white shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1400&auto=format&fit=crop"
              alt="Editorial"
              fill
              className="h-[600px] w-ful object-cover grayscale"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            {/* Floating Text */}
            <div className="absolute bottom-0 left-0 p-8">
              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-stone-300">
                Fashion Narrative
              </p>

              <h2 className="max-w-md text-3xl font-bold leading-tight text-white">
                Editorial layouts generated from structured semantic blocks.
              </h2>
            </div>
          </div>

          {/* Floating Accent Card */}
          <div className="absolute -top-10 -right-10 hidden w-56 border border-stone-200 bg-white p-6 shadow-xl lg:block">
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
              Live Renderer
            </p>

            <div className="mt-4 space-y-3">
              <div className="h-2 w-24 bg-stone-900" />
              <div className="h-2 w-full bg-stone-200" />
              <div className="h-2 w-5/6 bg-stone-200" />
              <div className="h-32 bg-stone-100" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
