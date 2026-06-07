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
          <figure key={block.id} className="my-16 md:my-24">
            <div className="overflow-hidden rounded-2xl md:rounded-3xl">
              <Image
                src={block.props?.url || ""}
                alt="Editorial image"
                width={2000}
                height={1200}
                className="h-[45vh] w-full object-cover md:h-[80vh]"
              />
            </div>

            {visibleCaption && (
              <figcaption className="mt-4 md:mt-6 px-4 text-center text-xs md:text-sm uppercase tracking-[0.2em] text-stone-500">
                {visibleCaption}
              </figcaption>
            )}
          </figure>
        );

      // Full Bleed
      case "fullBleed":
        return (
          <figure
            key={block.id}
            className="my-16 md:my-24 -mx-5 overflow-hidden aspect-[16/8] md:aspect-[16/6] md:-mx-10 lg:-mx-80"
          >
            <Image
              src={block.props?.url || ""}
              alt="Editorial image"
              width={2200}
              height={1200}
              className="h-full w-full object-cover"
            />

            {visibleCaption && (
              <figcaption className="mt-4 px-5 text-center text-xs md:text-sm italic text-stone-500">
                {visibleCaption}
              </figcaption>
            )}
          </figure>
        );

      // Gallery Grid
      case "galleryGrid":
        return (
          <figure key={block.id} className="my-12 md:my-16">
            <div className="overflow-hidden rounded-xl md:rounded-2xl">
              <Image
                src={block.props?.url || ""}
                alt="Editorial image"
                width={1400}
                height={1400}
                className="aspect-square w-full object-cover"
              />
            </div>

            {visibleCaption && (
              <figcaption className="mt-3 md:mt-4 text-center text-xs md:text-sm text-stone-500">
                {visibleCaption}
              </figcaption>
            )}
          </figure>
        );

      // Default Inline
      default:
        return (
          <figure key={block.id} className="my-12 md:my-16">
            <div className="overflow-hidden rounded-lg md:rounded-xl">
              <Image
                src={block.props?.url || ""}
                alt="Editorial image"
                width={1600}
                height={900}
                className="h-auto w-full object-cover"
              />
            </div>

            {visibleCaption && (
              <figcaption className="mt-3 md:mt-4 px-2 text-center text-xs md:text-sm italic text-stone-500">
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
        <section className="relative h-[60vh] w-full overflow-hidden md:h-[72vh]">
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
            <div className="mx-auto w-full max-w-7xl px-5 pb-10 md:px-6 md:pb-20">
              <p className="dm-sans mb-4 md:mb-6 text-[10px] md:text-xs uppercase tracking-[0.35em] text-stone-200">
                Editorial Story
              </p>

              <h1 className="poppins-light max-w-5xl text-4xl font-black leading-[0.95] tracking-tight text-white sm:text-5xl md:text-7xl">
                {article.title}
              </h1>

              {article.excerpt && (
                <p className="poppins-light mt-6 max-w-3xl text-base leading-relaxed text-stone-200 sm:text-lg md:mt-10 md:text-xl">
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
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-6 md:py-28">
            <p className="dm-sans mb-4 md:mb-6 text-[10px] md:text-xs uppercase tracking-[0.35em] text-stone-500">
              Editorial Story
            </p>

            <h1 className="poppins-medium max-w-5xl text-4xl font-black leading-[0.95] tracking-tight text-stone-950 sm:text-5xl md:text-7xl">
              {article.title}
            </h1>

            {article.excerpt && (
              <p className="poppins-light mt-6 max-w-3xl text-lg leading-relaxed text-stone-600 md:mt-10 md:text-2xl">
                {article.excerpt}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Content */}
      <section className="mx-auto max-w-4xl px-5 py-14 md:px-6 md:py-24">
        {blocks.map((block, index) => {
          switch (block.type) {
            // Heading
            case "heading":
              return (
                <h2
                  key={block.id}
                  className="poppins-regular mt-16 mb-6 text-3xl font-black leading-tight tracking-tight text-stone-950 sm:text-4xl md:mt-24 md:mb-8 md:text-5xl"
                >
                  {renderText(block.content)}
                </h2>
              );

            // Paragraph
            case "paragraph":
              return (
                <p
                  key={block.id}
                  className={`poppins-regular mb-6 text-base leading-[1.9] text-stone-600 md:mb-8 md:text-lg ${
                    index === 1
                      ? "first-letter:dm-sans first-letter:float-left first-letter:mr-3 md:first-letter:mr-4 first-letter:text-6xl md:first-letter:text-8xl first-letter:font-black first-letter:leading-none first-letter:text-stone-950"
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
                  className="my-16 border-y border-stone-300 py-10 text-center md:my-24 md:py-14"
                >
                  <p className="poppins-light text-2xl italic leading-relaxed text-stone-900 sm:text-3xl md:text-4xl">
                    “{renderText(block.content)}”
                  </p>
                </blockquote>
              );

            // Bullet List
            case "bulletListItem":
              return (
                <ul key={block.id} className="mb-4 list-disc pl-6 md:pl-8">
                  <li className="poppins-regular text-base leading-relaxed text-stone-600 marker:text-stone-600 md:text-lg">
                    {renderText(block.content)}
                  </li>
                </ul>
              );

            // Numbered List
            case "numberedListItem":
              return (
                <ol key={block.id} className="mb-4 list-decimal pl-6 md:pl-8">
                  <li className="poppins-light text-base leading-relaxed text-stone-700 marker:text-stone-400 md:text-xl">
                    {renderText(block.content)}
                  </li>
                </ol>
              );

            // Code Block
            case "codeBlock":
              return (
                <pre
                  key={block.id}
                  className="my-10 overflow-x-auto rounded-xl md:rounded-2xl bg-stone-950 p-5 text-xs text-stone-100 md:my-12 md:p-8 md:text-sm"
                >
                  <code>{renderText(block.content)}</code>
                </pre>
              );

            // Divider
            case "divider":
              return (
                <div
                  key={block.id}
                  className="my-14 flex justify-center md:my-20"
                >
                  <div className="h-px w-24 md:w-32 bg-stone-300" />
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
