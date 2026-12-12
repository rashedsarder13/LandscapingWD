import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";

import { site } from "@/config/site";
import { photos } from "@/content/photos";
import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

export function CallToAction() {
  const photo = photos.stonePatioLawn;
  return (
    <section aria-labelledby="cta-heading" className="relative isolate overflow-hidden bg-ink text-paper">
      <Image
        src={photo.src}
        alt=""
        fill
        placeholder="blur"
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-black/52" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/56 via-transparent to-black/24" />

      <div className="container-x flex min-h-[38rem] flex-col items-center justify-center py-28 text-center sm:min-h-[44rem]">
        <Reveal>
          <p className="eyebrow justify-center text-accent-light">Start your project</p>
          <h2
            id="cta-heading"
            className="mx-auto mt-6 max-w-4xl font-display text-5xl leading-[1.02] font-light tracking-[-0.02em] text-balance sm:text-7xl lg:text-8xl"
          >
            Ready to Transform <em className="text-accent-light italic">Your Garden?</em>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg text-paper/80">
            Let&apos;s discuss your ideas and create an outdoor space you&apos;ll love.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href="#contact">
              Request a Free Quote
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </ButtonLink>
            <ButtonLink href={site.phone.href} variant="outline-light">
              <Phone className="size-4" aria-hidden />
              {site.phone.display}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
