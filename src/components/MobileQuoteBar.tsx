"use client";

import { Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { site } from "@/config/site";
import { useQuote } from "./QuoteContext";

/** Sticky call / quote actions on small screens, shown once the hero has scrolled away. */
export function MobileQuoteBar() {
  const { requestQuote } = useQuote();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    let nearContact = false;
    const update = () => setShow(window.scrollY > window.innerHeight * 0.8 && !nearContact);
    const observer = new IntersectionObserver(([entry]) => {
      nearContact = entry.isIntersecting;
      update();
    });
    if (contact) observer.observe(contact);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-paper/10 bg-ink pb-[env(safe-area-inset-bottom)] transition-transform duration-500 sm:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
      inert={!show}
    >
      <a
        href={site.phone.href}
        className="flex items-center justify-center gap-2 py-4 text-sm font-semibold text-paper"
      >
        <Phone className="size-4 text-accent-light" aria-hidden />
        Call us
      </a>
      <button
        type="button"
        onClick={() => requestQuote()}
        className="bg-brand-secondary py-4 text-sm font-semibold text-white"
      >
        Free Quote
      </button>
    </div>
  );
}
