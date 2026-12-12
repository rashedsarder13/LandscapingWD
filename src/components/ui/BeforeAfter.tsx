"use client";

import { ChevronsLeftRight } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";

import type { Photo } from "@/content/photos";

type BeforeAfterProps = {
  before: Photo;
  after: Photo;
  label: string;
  note?: string;
  sizes?: string;
};

/**
 * Before/after comparison. A transparent native range input sits over the images,
 * so dragging, touch and keyboard (arrow keys, Home/End) all work.
 */
export function BeforeAfter({ before, after, label, note, sizes = "100vw" }: BeforeAfterProps) {
  const [position, setPosition] = useState(50);
  const id = useId();

  return (
    <figure className="relative">
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-ink select-none">
        <Image
          src={after.src}
          alt={`After: ${after.alt}`}
          fill
          placeholder="blur"
          sizes={sizes}
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={before.src}
            alt={`Before: ${before.alt}`}
            fill
            placeholder="blur"
            sizes={sizes}
            className="object-cover brightness-[0.92] saturate-[0.8]"
          />
        </div>

        <label htmlFor={id} className="sr-only">
          {label}: drag to compare before and after
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          step={1}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-valuetext={`Showing ${position}% before, ${100 - position}% after`}
          className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize appearance-none opacity-0"
        />

        {/* Divider + handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-px bg-paper peer-focus-visible:[&>span]:ring-2 peer-focus-visible:[&>span]:ring-brand peer-focus-visible:[&>span]:ring-offset-2 peer-focus-visible:[&>span]:ring-offset-ink"
          style={{ left: `${position}%` }}
          aria-hidden
        >
          <span className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-paper/60 bg-black/56 text-paper backdrop-blur-sm">
            <ChevronsLeftRight className="size-5" />
          </span>
        </div>

        <span className="pointer-events-none absolute top-4 left-4 bg-black/60 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.2em] text-paper uppercase">
          Before
        </span>
        <span className="pointer-events-none absolute top-4 right-4 bg-brand-secondary px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.2em] text-white uppercase">
          After
        </span>
      </div>
      {note && <figcaption className="mt-3 text-xs tracking-wide text-paper/85">{note}</figcaption>}
    </figure>
  );
}
