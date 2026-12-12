"use client";

import { Expand } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { photos } from "@/content/photos";
import { BeforeAfter } from "../ui/BeforeAfter";
import { ButtonLink } from "../ui/Button";
import { Lightbox, type LightboxItem } from "../ui/Lightbox";
import { Reveal } from "../ui/Reveal";

const featured: (LightboxItem & { layout: string; sizes: string })[] = [
  {
    photo: photos.circularPatio,
    title: "A circular sett patio",
    category: "Patios & paving",
    layout: "lg:col-span-7 lg:row-span-2 aspect-[4/3] lg:aspect-auto",
    sizes: "(min-width: 1024px) 56vw, 100vw",
  },
  {
    photo: photos.pavingDetail,
    title: "Clean lines, precise edges",
    category: "Hard landscaping",
    layout: "lg:col-span-5 aspect-[4/3]",
    sizes: "(min-width: 1024px) 38vw, 100vw",
  },
  {
    photo: photos.brickPathPlanting,
    title: "Brick paths through planting",
    category: "Brickwork & planting",
    layout: "lg:col-span-5 aspect-[4/3]",
    sizes: "(min-width: 1024px) 38vw, 100vw",
  },
];

const steps = [
  {
    title: "Listen & plan",
    text: "We start with how you want to use the space, then shape a layout and choose materials that suit your home.",
  },
  {
    title: "Build it properly",
    text: "Groundwork, levels and foundations done right, so patios, paths and walls stay looking good for years.",
  },
  {
    title: "Bring it to life",
    text: "Lawns, borders and finishing touches turn a building project into a garden you'll love being in.",
  },
];

export function Transformations() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-ink py-24 text-paper sm:py-32 lg:py-40"
    >
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow text-accent-light">Featured garden transformations</p>
            <h2
              id="projects-heading"
              className="mt-6 font-display text-5xl leading-[1.04] font-light tracking-[-0.02em] text-balance sm:text-6xl lg:text-7xl"
            >
              From overlooked <em className="text-accent-light italic">to outstanding.</em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-paper/85">
              A complete transformation changes how a garden feels and how you use it. Drag the
              slider to see the difference a considered redesign can make.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-8">
            <BeforeAfter
              before={photos.lawnBefore}
              after={photos.porcelainPatioGarden}
              label="Garden transformation"
              sizes="(min-width: 1024px) 60vw, 100vw"
              note="Illustrative example using stock photography. WD Landscapes LTD project photos to follow."
            />
          </Reveal>

          <Reveal delay={150} as="ol" className="flex flex-col justify-center gap-10 lg:col-span-4">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-6 border-t border-paper/15 pt-6">
                <span className="font-display text-3xl text-accent-light tabular-nums">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-2xl">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-paper/85">{step.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>

        {/* Asymmetric featured grid */}
        <div className="mt-24 grid gap-4 sm:gap-5 lg:mt-32 lg:grid-cols-12 lg:grid-rows-2">
          {featured.map((item, i) => (
            <Reveal key={item.title} delay={i * 120} className={`relative ${item.layout}`}>
              <button
                type="button"
                onClick={() => setLightbox(i)}
                className="group relative block h-full w-full overflow-hidden text-left"
                aria-label={`View larger: ${item.title}`}
              >
                <Image
                  src={item.photo.src}
                  alt={item.photo.alt}
                  fill
                  placeholder="blur"
                  sizes={item.sizes}
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/68 via-black/8 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                  <span>
                    <span className="block text-[0.65rem] font-semibold tracking-[0.22em] text-accent-light uppercase">
                      {item.category}
                    </span>
                    <span className="mt-2 block font-display text-2xl sm:text-3xl">{item.title}</span>
                  </span>
                  <Expand
                    className="size-5 shrink-0 text-paper/85 transition-colors group-hover:text-accent-light"
                    aria-hidden
                  />
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-paper/15 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm text-paper/85">
            Images in this section are illustrative and will be replaced with completed WD
            Landscapes LTD projects.
          </p>
          <ButtonLink href="#gallery" variant="outline-light">
            View the full gallery
          </ButtonLink>
        </div>
      </div>

      <Lightbox items={featured} index={lightbox} onChange={setLightbox} />
    </section>
  );
}
