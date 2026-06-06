import Image from "next/image";

import type { Article } from "@/types/article";
import type { EditorBlock } from "@/types/editor";

interface Props {
  article: Article;
}

export default function EditorialRenderer({ article }: Props) {
  const blocks = article.content as EditorBlock[];

  function renderText(content?: EditorBlock["content"]) {
    if (!content) return "";

    return content.map((item) => item.text).join("");
  }

  function renderImage(block: EditorBlock) {
    let imageMetadata: {
      preset?: string;

      caption?: string;
    } = {};

    try {
      imageMetadata = JSON.parse(block.props?.caption || "{}");
    } catch {
      imageMetadata = {
        caption: block.props?.caption || "",
      };
    }

    const preset = imageMetadata.preset || "inline";

    const visibleCaption = imageMetadata.caption || "";

    switch (preset) {
      // Cinematic Hero
      case "cinematicHero":
        return (
          <figure key={block.id} className="my-24">
            <div className="overflow-hidden rounded-3xl">
              <Image
                src={block.props?.url || ""}
                alt="Editorial image"
                width={2000}
                height={1200}
                className="h-[80vh] w-full object-cover"
              />
            </div>

            {visibleCaption && (
              <figcaption className="mt-6 text-center text-sm uppercase tracking-[0.2em] text-stone-500">
                {visibleCaption}
              </figcaption>
            )}
          </figure>
        );

      // Full Bleed
      case "fullBleed":
        return (
          <figure key={block.id} className="my-24 -mx-6 md:-mx-10 lg:-mx-60">
            <Image
              src={block.props?.url || ""}
              alt="Editorial image"
              width={2200}
              height={1400}
              className="h-auto w-full object-cover"
            />

            {visibleCaption && (
              <figcaption className="mt-4 px-6 text-center text-sm italic text-stone-500">
                {visibleCaption}
              </figcaption>
            )}
          </figure>
        );

      // Gallery Grid
      case "galleryGrid":
        return (
          <figure key={block.id} className="my-16">
            <div className="overflow-hidden rounded-2xl">
              <Image
                src={block.props?.url || ""}
                alt="Editorial image"
                width={1400}
                height={1400}
                className="aspect-square w-full object-cover"
              />
            </div>

            {visibleCaption && (
              <figcaption className="mt-4 text-center text-sm text-stone-500">
                {visibleCaption}
              </figcaption>
            )}
          </figure>
        );

      // Default Inline
      default:
        return (
          <figure key={block.id} className="my-16">
            <div className="overflow-hidden rounded-xl">
              <Image
                src={block.props?.url || ""}
                alt="Editorial image"
                width={1600}
                height={900}
                className="h-auto w-full object-cover"
              />
            </div>

            {visibleCaption && (
              <figcaption className="mt-4 text-center text-sm italic text-stone-500">
                {visibleCaption}
              </figcaption>
            )}
          </figure>
        );
    }
  }

  return (
    <article className="bg-stone-50 text-stone-900">
      {/* Cover Image */}
      {article.cover_image && (
        <section className="relative h-[72vh] w-full overflow-hidden">
          <Image
            src={article.cover_image}
            alt={article.title}
            fill
            priority
            className="object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/0" />

          {/* Hero Content */}
          <div className="absolute inset-0 flex items-end">
            <div className="mx-auto w-full max-w-7xl px-6 pb-20">
              <p className="dm-sans mb-6 text-xs uppercase tracking-[0.35em] text-stone-200">
                Editorial Story
              </p>

              <h1 className="poppins-light max-w-5xl text-5xl font-black leading-[0.9] tracking-tight text-white md:text-7xl">
                {article.title}
              </h1>

              {article.excerpt && (
                <p className="poppins-light mt-10 max-w-3xl text-xl leading-relaxed text-stone-200">
                  {article.excerpt}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Fallback Hero */}
      {!article.cover_image && (
        <section className="border-b border-stone-200">
          <div className="mx-auto max-w-7xl px-6 py-28">
            <p className="dm-sans mb-6 text-xs uppercase tracking-[0.35em] text-stone-500">
              Editorial Story
            </p>

            <h1 className="poppins-medium max-w-5xl text-5xl font-black leading-[0.9] tracking-tight text-stone-950 md:text-7xl">
              {article.title}
            </h1>

            {article.excerpt && (
              <p className="poppins-light mt-10 max-w-3xl text-2xl leading-relaxed text-stone-600">
                {article.excerpt}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-24">
        {blocks.map((block, index) => {
          switch (block.type) {
            // Heading
            case "heading":
              return (
                <h2
                  key={block.id}
                  className="poppins-regular mt-24 mb-8 text-4xl font-black leading-tight tracking-tight text-stone-950 md:text-5xl"
                >
                  {renderText(block.content)}
                </h2>
              );

            // Paragraph
            case "paragraph":
              return (
                <p
                  key={block.id}
                  className={`poppins-light mb-8 text-xl leading-[1.9] text-stone-700 ${
                    index === 1
                      ? "first-letter:dm-sans first-letter:float-left first-letter:mr-4 first-letter:text-8xl first-letter:font-black first-letter:leading-none first-letter:text-stone-950"
                      : ""
                  }`}
                >
                  {renderText(block.content)}
                </p>
              );

            // Image
            case "image":
              return renderImage(block);

            // Quote
            case "quote":
              return (
                <blockquote
                  key={block.id}
                  className="my-24 border-y border-stone-300 py-14 text-center"
                >
                  <p className="poppins-light text-3xl italic leading-relaxed text-stone-900 md:text-4xl">
                    “{renderText(block.content)}”
                  </p>
                </blockquote>
              );

            // Bullet List
            case "bulletListItem":
              return (
                <ul key={block.id} className="mb-4 list-disc pl-8">
                  <li className="poppins-light text-xl leading-relaxed text-stone-700 marker:text-stone-400">
                    {renderText(block.content)}
                  </li>
                </ul>
              );

            // Numbered List
            case "numberedListItem":
              return (
                <ol key={block.id} className="mb-4 list-decimal pl-8">
                  <li className="poppins-light text-xl leading-relaxed text-stone-700 marker:text-stone-400">
                    {renderText(block.content)}
                  </li>
                </ol>
              );

            // Code Block
            case "codeBlock":
              return (
                <pre
                  key={block.id}
                  className="my-12 overflow-x-auto rounded-2xl bg-stone-950 p-8 text-sm text-stone-100"
                >
                  <code>{renderText(block.content)}</code>
                </pre>
              );

            // Divider
            case "divider":
              return (
                <div key={block.id} className="my-20 flex justify-center">
                  <div className="h-px w-32 bg-stone-300" />
                </div>
              );

            default:
              return null;
          }
        })}
      </section>
    </article>
  );
}
