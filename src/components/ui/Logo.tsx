import Image from "next/image";

import logoFull from "@/assets/brand/logo.png";
import logoWordmark from "@/assets/brand/logo-wordmark.png";

/**
 * The original WD Landscapes LTD logo (src/assets/brand/logo-original.png).
 *
 * - "full":     hexagon emblem + wordmark, exactly as designed.
 * - "wordmark": the logo's own horizontal line ("WD Landscapes LTD"), for the header.
 *
 * Both are lossless crops with the original grey separated out, so they sit directly
 * on the charcoal `bg-ink` surfaces. Size by height only (w-auto) so the proportions
 * never change. The lettering is white: don't place the logo on light backgrounds.
 */
export function Logo({
  variant = "wordmark",
  className = "",
  preload = false,
}: {
  variant?: "full" | "wordmark";
  className?: string;
  preload?: boolean;
}) {
  const src = variant === "full" ? logoFull : logoWordmark;
  return (
    <Image
      src={src}
      alt="WD Landscapes LTD"
      preload={preload}
      sizes="400px"
      className={`w-auto ${className}`}
    />
  );
}
