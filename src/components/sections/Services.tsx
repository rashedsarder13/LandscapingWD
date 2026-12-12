"use client";

import { ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { photos } from "@/content/photos";
import { services, type Service } from "@/content/services";
import { useQuote } from "../QuoteContext";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";
import { Reveal } from "../ui/Reveal";

export function Services() {
  const [active, setActive] = useState(0);
  const [detail, setDetail] = useState<Service | null>(null);
  const { requestQuote } = useQuote();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-paper-deep py-24 sm:py-32 lg:py-40"
    >
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-accent-deep">Landscaping services</p>
            <h2
              id="services-heading"
              className="mt-6 font-display text-5xl leading-[1.04] font-light tracking-[-0.02em] text-balance sm:text-6xl"
            >
              Everything your garden needs, <em className="italic">built to last.</em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-muted">
              From the structure of patios, paths and walls to the lawns and planting that bring
              it all to life, each service can stand alone or come together as one complete
              transformation.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Service list */}
          <ol className="border-t border-text/15 lg:col-span-6">
            {services.map((service, i) => {
              const isActive = i === active;
              const photo = photos[service.photo];
              return (
                <li
                  key={service.slug}
                  className="border-b border-text/15"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <div className="group py-8 lg:py-9">
                    {/* Mobile image */}
                    <div className="relative mb-6 aspect-[16/10] overflow-hidden lg:hidden">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        placeholder="blur"
                        sizes="100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex items-baseline gap-6">
                      <span
                        className={`font-display text-sm tabular-nums transition-colors duration-500 ${
                          isActive ? "text-accent-deep" : "text-muted"
                        }`}
                      >
                        0{i + 1}
                      </span>
                      <div className="flex-1">
                        <h3
                          className={`font-display text-3xl leading-tight transition-colors duration-500 sm:text-4xl ${
                            isActive ? "text-text" : "text-text lg:text-text/45"
                          }`}
                        >
                          {service.title}
                        </h3>
                        <div
                          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                            isActive
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="mt-4 max-w-lg leading-relaxed text-muted">
                              {service.summary}
                            </p>
                            <button
                              type="button"
                              onClick={() => setDetail(service)}
                              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-text transition-colors hover:text-accent-deep"
                              aria-haspopup="dialog"
                            >
                              Learn more
                              <span className="sr-only"> about {service.title}</span>
                              <ArrowUpRight
                                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden
                              />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Desktop image stage */}
          <div className="relative hidden lg:col-span-6 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-ink">
              {services.map((service, i) => {
                const photo = photos[service.photo];
                return (
                  <Image
                    key={service.slug}
                    src={photo.src}
                    alt={i === active ? photo.alt : ""}
                    aria-hidden={i !== active}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 44vw, 0px"
                    className={`object-cover transition-[opacity,transform] duration-[1200ms] ease-out ${
                      i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                    }`}
                  />
                );
              })}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/64 to-transparent p-8 pt-24">
                <p className="font-display text-2xl text-paper">{services[active].title}</p>
                <p className="mt-1 text-xs tracking-[0.2em] text-paper/85 uppercase">
                  Illustrative image
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal open={detail !== null} onClose={() => setDetail(null)} labelledBy="service-dialog-title">
        {detail && (
          <div className="relative grid w-[min(64rem,calc(100vw-2rem))] overflow-y-auto bg-paper text-text md:grid-cols-2">
            <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[34rem]">
              <Image
                src={photos[detail.photo].src}
                alt={photos[detail.photo].alt}
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 32rem, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col p-7 sm:p-10">
              <button
                type="button"
                onClick={() => setDetail(null)}
                className="absolute top-3 right-3 inline-flex size-11 items-center justify-center bg-paper/90 text-text transition-colors hover:bg-brand hover:text-white"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
              <p className="eyebrow text-accent-deep">Service</p>
              <h3 id="service-dialog-title" className="mt-4 font-display text-4xl leading-tight">
                {detail.title}
              </h3>
              <div className="mt-6 space-y-4 leading-relaxed text-muted">
                {detail.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-8 text-[0.68rem] font-semibold tracking-[0.18em] text-muted uppercase">
                Can include
              </p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {detail.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent-deep" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <Button
                  type="button"
                  className="w-full sm:w-auto"
                  onClick={() => {
                    const title = detail.title;
                    setDetail(null);
                    // Let the dialog close (and restore focus) before scrolling to the form.
                    window.setTimeout(() => requestQuote(title), 60);
                  }}
                >
                  Request a quote for {detail.title.toLowerCase()}
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
