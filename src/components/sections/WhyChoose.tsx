import { BrickWall, Handshake, Ruler, Sprout, type LucideIcon } from "lucide-react";
import Image from "next/image";

import { site } from "@/config/site";
import { photos } from "@/content/photos";
import { Reveal } from "../ui/Reveal";

const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: BrickWall,
    title: "Quality Workmanship",
    text: "Patios, walls and paths built on solid preparation, because the parts you can't see matter as much as the finish.",
  },
  {
    icon: Ruler,
    title: "Attention to Detail",
    text: "Straight lines, even joints, consistent levels and tidy edges. The small things that make a garden look professionally finished.",
  },
  {
    icon: Sprout,
    title: "Complete Garden Transformations",
    text: "Hard landscaping, soft landscaping and brickwork under one roof, so the whole garden comes together as a single, coherent design.",
  },
  {
    icon: Handshake,
    title: "Professional Service",
    text: "Clear communication from first conversation to final walk-round, with a tidy site and a respectful approach to your home.",
  },
];

export function WhyChoose() {
  return (
    <section aria-labelledby="why-heading" className="py-24 sm:py-32 lg:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden lg:sticky lg:top-28">
            <Image
              src={photos.landscaperAtWork.src}
              alt={photos.landscaperAtWork.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover object-[35%_50%]"
            />
            <span className="absolute bottom-4 left-4 bg-paper/90 px-3 py-1.5 text-[0.65rem] tracking-[0.2em] text-muted uppercase">
              Illustrative image
            </span>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow text-accent-deep">Why choose us</p>
            <h2
              id="why-heading"
              className="mt-6 font-display text-5xl leading-[1.04] font-light tracking-[-0.02em] text-balance sm:text-6xl"
            >
              Why choose <em className="italic">{site.name}?</em>
            </h2>
          </Reveal>

          <ul className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 90} className="border-t border-line pt-8">
                <Icon className="size-8 text-accent-deep" strokeWidth={1.25} aria-hidden />
                <h3 className="mt-6 font-display text-2xl leading-snug">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
