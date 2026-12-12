"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";

import type { Photo } from "@/content/photos";
import { Modal } from "./Modal";

export type LightboxItem = { photo: Photo; title: string; category?: string };

type LightboxProps = {
  items: LightboxItem[];
  index: number | null;
  onChange: (index: number | null) => void;
};

export function Lightbox({ items, index, onChange }: LightboxProps) {
  const open = index !== null && items.length > 0;
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      onChange((index + delta + items.length) % items.length);
    },
    [index, items.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const item = index !== null ? items[index] : null;

  return (
    <Modal
      open={open}
      onClose={() => onChange(null)}
      labelledBy="lightbox-title"
      className="h-[100dvh] w-[100vw]"
    >
      {item && (
        <div
          className="relative flex h-full w-full flex-col"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onChange(null);
          }}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p className="text-xs tracking-[0.2em] text-paper/85 tabular-nums uppercase" aria-live="polite">
              {index! + 1} / {items.length}
            </p>
            <button
              type="button"
              onClick={() => onChange(null)}
              className="inline-flex size-11 items-center justify-center text-paper transition-colors hover:text-accent-light"
              aria-label="Close gallery"
              autoFocus
            >
              <X className="size-6" />
            </button>
          </div>

          <div className="relative mx-4 flex-1 sm:mx-20">
            <Image
              key={item.photo.src.src}
              src={item.photo.src}
              alt={item.photo.alt}
              fill
              placeholder="blur"
              sizes="100vw"
              quality={85}
              className="animate-[fade-in_0.4s_ease-out] object-contain"
            />
          </div>

          <div className="flex flex-col gap-1 px-4 py-5 text-center sm:px-6">
            {item.category && (
              <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-accent-light uppercase">
                {item.category}
              </p>
            )}
            <h2 id="lightbox-title" className="font-display text-2xl text-paper">
              {item.title}
            </h2>
            <p className="text-xs text-paper/85">
              Illustrative photo by{" "}
              <a href={item.photo.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-paper">
                {item.photo.credit} on Unsplash
              </a>
            </p>
          </div>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute top-1/2 left-1 inline-flex size-12 -translate-y-1/2 items-center justify-center text-paper/80 transition-colors hover:text-accent-light sm:left-4"
                aria-label="Previous image"
              >
                <ChevronLeft className="size-8" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute top-1/2 right-1 inline-flex size-12 -translate-y-1/2 items-center justify-center text-paper/80 transition-colors hover:text-accent-light sm:right-4"
                aria-label="Next image"
              >
                <ChevronRight className="size-8" />
              </button>
            </>
          )}
        </div>
      )}
    </Modal>
  );
}
