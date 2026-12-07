import { cn } from "@/lib/cn";
import type { ImageSrc } from "@/lib/images";
import { Badge, type BadgeTone } from "./Badge";
import { ImageBlock } from "./ImageBlock";
import styles from "./motion.module.css";

export type SlateGame = { title: string; src: ImageSrc; alt: string; status: string; tone: BadgeTone };

/** Cards per half of the loop: at 316 px each, six cover a 1,440 px screen so the seam never shows. */
const MIN_PER_HALF = 6;

/** Games hero slate: 46 s marquee of game cards; focusable, pauses on hover or focus. */
export function GameSlate({ games }: { games: SlateGame[] }) {
  // Short slates repeat within each half; the -50% loop still lines up because both halves are identical.
  const half = Array.from({ length: Math.ceil(MIN_PER_HALF / games.length) }, () => games).flat();
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="Game slate, scrolling. Hover or focus to pause."
      className={cn(
        styles.marqueeWrap,
        "mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]",
      )}
    >
      <ul className={cn(styles.slate, "m-0 flex w-max list-none p-0")}>
        {[...half, ...half].map((g, i) => (
          <li
            key={i}
            aria-hidden={i >= games.length ? true : undefined}
            className="mr-4 flex flex-[0_0_300px] flex-col border border-line bg-surface"
          >
            <ImageBlock src={g.src} alt={g.alt} sizes="300px" className="border-b border-line md:h-[250px]" />
            <div className="flex flex-col gap-3 p-5">
              <Badge tone={g.tone}>{g.status}</Badge>
              <div className="text-[30px] leading-[0.95] font-black tracking-[-0.045em] uppercase">{g.title}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
