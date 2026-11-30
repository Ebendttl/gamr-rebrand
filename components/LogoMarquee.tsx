import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import styles from "./motion.module.css";

export type Logo = { name: string; src: string; width: number; height: number };

/**
 * Optical size: wide wordmarks look larger than round or square marks at the same pixel height, so each logo's
 * height is scaled by its aspect ratio around the base height (28 px desktop, 22 px on phones, set in CSS).
 */
function scaleFor({ width, height }: Logo): number {
  const ratio = width / height;
  return Math.min(1.3, Math.max(0.82, (ratio / 3.2) ** -0.32));
}

/** "Trusted by" strip: continuous 38 s marquee with an edge fade, paused on hover. Logos only, evenly spaced. */
export function LogoMarquee({ logos }: { logos: Logo[] }) {
  return (
    <div
      className={cn(
        styles.marqueeWrap,
        "flex-[1_1_600px] overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [--logo-h:22px] md:[--logo-h:28px]",
      )}
    >
      <ul className={cn(styles.marquee, "m-0 flex w-max list-none items-center p-0")}>
        {[...logos, ...logos].map((logo, i) => (
          <li
            key={i}
            aria-hidden={i >= logos.length ? true : undefined}
            className="flex h-12 flex-none items-center justify-center px-8 md:px-11"
          >
            <Image
              src={logo.src}
              alt={logo.name}
              width={logo.width}
              height={logo.height}
              style={{ "--logo-scale": scaleFor(logo).toFixed(3) } as CSSProperties}
              className="block h-[calc(var(--logo-h)*var(--logo-scale))] w-auto opacity-[0.82]"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
