import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";

import { site } from "@/config/site";
import { photos } from "@/content/photos";
import { ButtonLink } from "../ui/Button";

const strip = ["Garden transformations", "Hard landscaping", "Soft landscaping", "Brickwork"];

export function Hero() {
  const hero = photos.heroGardenDeck;
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="100vw"
          quality={80}
          className="hero-drift object-cover object-[60%_50%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/72 via-black/44 to-black/8" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/68 via-black/24 to-transparent" />
      </div>

      <div className="container-x flex flex-1 flex-col justify-end pt-36 pb-12 sm:pb-16 lg:pb-20">
        <div className="max-w-4xl">
          <p className="eyebrow text-accent-light">Landscaping in {site.location}</p>
          <h1
            id="hero-heading"
            className="mt-6 font-display text-[2.85rem] leading-[1.02] font-light tracking-[-0.02em] text-balance sm:text-7xl lg:text-[6.25rem]"
          >
            Transforming Outdoor Spaces Into{" "}
            <em className="font-normal text-accent-light italic">Something Special.</em>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-paper/80 sm:text-lg">
            From beautifully designed gardens to complete outdoor transformations, {site.name}{" "}
            helps bring your outdoor vision to life.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <ButtonLink href="#contact">
              Request a Free Quote
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </ButtonLink>
            <ButtonLink href="#projects" variant="outline-light">
              Explore Our Work
            </ButtonLink>
          </div>
        </div>

        <div className="mt-16 flex items-end justify-between gap-8 border-t border-paper/15 pt-6 lg:mt-24">
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-xs font-medium tracking-[0.18em] text-paper/85 uppercase">
            {strip.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <a
            href="#about"
            className="hidden shrink-0 items-center gap-3 text-xs tracking-[0.2em] text-paper/85 uppercase transition-colors hover:text-paper md:flex"
          >
            Scroll
            <ArrowDown className="size-4 animate-bounce motion-reduce:animate-none" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
