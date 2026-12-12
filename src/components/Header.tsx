"use client";

import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { nav, site } from "@/config/site";
import { useQuote } from "./QuoteContext";
import { Button } from "./ui/Button";
import { Logo } from "./ui/Logo";

export function Header() {
  const { requestQuote } = useQuote();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("top");
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Mobile menu: lock scroll, close on Escape, move focus into the panel.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {/* Solid charcoal, so the logo stays clear over any section. */}
      <header
        className={`bg-ink fixed inset-x-0 top-0 z-50 py-3 transition-shadow duration-500 ${
          scrolled || open ? "shadow-[0_10px_30px_-12px_rgb(0_0_0/0.45)]" : ""
        }`}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <a href="#top" className="shrink-0" aria-label={`${site.name}, back to top`}>
            <Logo variant="wordmark" preload className="h-[18px] sm:h-[22px] xl:h-[26px]" />
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={active === item.id ? "true" : undefined}
                    className="relative py-2 text-[0.82rem] font-medium tracking-wide text-paper transition-colors hover:text-white aria-[current=true]:text-white"
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute -bottom-0.5 left-0 h-px bg-accent-light transition-all duration-500 ${
                        active === item.id ? "w-full" : "w-0"
                      }`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.phone.href}
              className="hidden items-center gap-2 text-[0.82rem] font-medium text-paper transition-colors hover:text-white xl:flex"
            >
              <Phone className="size-4 text-accent-light" aria-hidden />
              {site.phone.display}
            </a>
            <span className="hidden sm:block">
              <Button type="button" onClick={() => requestQuote()} className="!px-5 !py-3">
                Request a Quote
              </Button>
            </span>
            <button
              ref={menuButton}
              type="button"
              className="inline-flex size-11 items-center justify-center text-paper lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu: a sibling of <header>, positioned against the viewport. */}
      <div
        id="mobile-menu"
        ref={panel}
        hidden={!open}
        className="bg-ink fixed inset-x-0 top-[68px] bottom-0 z-40 overflow-y-auto lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pt-8 pb-10">
          <ul className="flex flex-col divide-y divide-paper/10 border-y border-paper/10">
            {nav.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-5 font-display text-3xl text-paper"
                >
                  {item.label}
                  <span className="font-sans text-xs tracking-[0.2em] text-paper">
                    0{i + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-3 pt-10">
            <Button
              type="button"
              onClick={() => {
                setOpen(false);
                requestQuote();
              }}
            >
              Request a Free Quote
            </Button>
            <a
              href={site.phone.href}
              className="flex items-center justify-center gap-2 border border-paper/25 py-3.5 text-sm font-semibold text-paper"
            >
              <Phone className="size-4 text-accent-light" aria-hidden />
              Call {site.phone.display}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
