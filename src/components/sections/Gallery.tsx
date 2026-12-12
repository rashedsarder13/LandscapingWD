"use client";

import { Plus } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

import { gallery, galleryCategories } from "@/content/gallery";
import { photos } from "@/content/photos";
import { Lightbox } from "../ui/Lightbox";
import { Reveal } from "../ui/Reveal";

type Filter = (typeof galleryCategories)[number];

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = useMemo(
    () =>
      gallery
        .filter((g) => filter === "All" || g.category === filter)
        .map((g) => ({ photo: photos[g.photo], title: g.title, category: g.category })),
    [filter],
  );

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="bg-paper-deep py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="eyebrow text-accent-deep">Our work</p>
            <h2
              id="gallery-heading"
              className="mt-6 font-display text-5xl leading-[1.04] font-light tracking-[-0.02em] sm:text-6xl"
            >
              Project <em className="italic">gallery</em>
            </h2>
            <p className="mt-5 max-w-lg text-muted">
              Patios, brickwork, planting and complete garden designs. Illustrative
              photography for now; WD Landscapes LTD&apos;s own project photos will appear here.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div role="group" aria-label="Filter gallery" className="flex flex-wrap gap-2">
              {galleryCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={filter === c}
                  onClick={() => setFilter(c)}
                  className="border border-text/20 px-4 py-2.5 text-xs font-semibold tracking-wide transition-colors hover:border-text aria-pressed:border-text aria-pressed:bg-text aria-pressed:text-paper"
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <ul className="mt-14 columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3" aria-live="polite">
          {items.map((item, i) => (
            <li key={item.photo.src.src} className="mb-4 break-inside-avoid sm:mb-5">
              <button
                type="button"
                onClick={() => setLightbox(i)}
                className="group relative block w-full overflow-hidden text-left"
                aria-label={`View larger: ${item.title}`}
              >
                <Image
                  src={item.photo.src}
                  alt={item.photo.alt}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                  className="h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                />
                <span className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/36" />
                <span className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-4 bg-gradient-to-t from-black/64 to-transparent p-5 pt-16 text-paper opacity-100 transition-all duration-500 group-hover:translate-y-0 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  <span>
                    <span className="block text-[0.62rem] font-semibold tracking-[0.22em] text-accent-light uppercase">
                      {item.category}
                    </span>
                    <span className="mt-1 block font-display text-xl">{item.title}</span>
                  </span>
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-paper/50">
                    <Plus className="size-4" aria-hidden />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox items={items} index={lightbox} onChange={setLightbox} />
    </section>
  );
}
