import Image from "next/image";

import { site } from "@/config/site";
import { photos } from "@/content/photos";
import { Reveal } from "../ui/Reveal";

const facts = [
  { label: "Based in", value: site.location, note: "Working across the surrounding area" },
  { label: "Specialists in", value: "Hard & soft", note: "Landscaping, brickwork and planting" },
  { label: "Registered", value: "Limited company", note: `Company No. ${site.company.number}` },
];

export function Intro() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6 lg:pr-8">
          <Reveal>
            <p className="eyebrow text-accent-deep">About {site.shortName}</p>
            <h2
              id="about-heading"
              className="mt-6 font-display text-5xl leading-[1.04] font-light tracking-[-0.02em] text-balance sm:text-6xl lg:text-7xl"
            >
              Your Outdoor Space, <em className="italic">Reimagined.</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="mt-10 space-y-5 text-lg leading-relaxed text-muted">
            <p>
              A great garden doesn&apos;t happen by accident. At {site.name} we look at the whole
              space: how you&apos;ll use it, how it sits with your home and how it will look in
              every season. Then we build it properly.
            </p>
            <p>
              Whether it&apos;s a new patio, a planted border or a complete transformation that
              combines hard and soft landscaping with brickwork, every project gets the same
              attention to detail, from groundwork and levels to the final pointing and planting.
            </p>
            <p className="text-text">
              You get a clear plan, honest advice and a finished garden you&apos;ll want to spend
              time in.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <dl className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label} className="bg-paper p-5">
                  <dt className="text-[0.68rem] font-semibold tracking-[0.18em] text-muted uppercase">
                    {f.label}
                  </dt>
                  <dd className="mt-2 font-display text-2xl text-text">{f.value}</dd>
                  <dd className="mt-1 text-sm text-muted">{f.note}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6">
          <Reveal className="relative ml-auto aspect-[4/5] w-[86%] overflow-hidden">
            <Image
              src={photos.brickHousePatio.src}
              alt={photos.brickHousePatio.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 42vw, 86vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal
            delay={180}
            className="absolute bottom-[-2.5rem] left-0 aspect-[4/3] w-[52%] overflow-hidden border-[10px] border-paper shadow-2xl shadow-ink/20"
          >
            <Image
              src={photos.brickWallBorder.src}
              alt={photos.brickWallBorder.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 26vw, 52vw"
              className="object-cover"
            />
          </Reveal>
          <p className="absolute top-4 -left-2 hidden origin-top-left -rotate-90 translate-y-40 text-[0.65rem] tracking-[0.3em] text-muted uppercase lg:block">
            Illustrative photography
          </p>
        </div>
      </div>
    </section>
  );
}
