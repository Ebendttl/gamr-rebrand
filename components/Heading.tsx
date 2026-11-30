import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Hero H1: first line solid, second line outlined. `fit` shrinks it on phones (and thins the outline) so a
 * full-screen hero's headline, copy and first button fit the first screen; `as` renders other slides as h2.
 */
export function HeroTitle({
  line1,
  line2,
  as: Tag = "h1",
  fit = false,
}: {
  line1: ReactNode;
  line2: ReactNode;
  as?: "h1" | "h2";
  fit?: boolean;
}) {
  return (
    <Tag
      className={cn(
        "m-0 leading-[0.92] font-black tracking-[-0.045em] text-white uppercase",
        fit ? "text-[length:clamp(30px,8.6cqw,44px)] md:text-[length:clamp(42px,7.4cqw,108px)]" : "text-[length:clamp(42px,7.4cqw,108px)]",
      )}
    >
      {line1}
      <br />
      <span
        className={cn(
          "text-transparent",
          fit ? "[-webkit-text-stroke:1.5px_#FFFFFF] md:[-webkit-text-stroke:2px_#FFFFFF]" : "[-webkit-text-stroke:2px_#FFFFFF]",
        )}
      >
        {line2}
      </span>
    </Tag>
  );
}

/** Page H1 for documents (story and legal pages): the section H2 scale, heavier. */
export function DocTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="m-0 text-[length:clamp(32px,4.6cqw,66px)] leading-[0.96] font-black tracking-[-0.04em] text-white uppercase">
      {children}
    </h1>
  );
}

/** Section H2 used outside SectionHeading (split layouts). */
export function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="m-0 text-[length:clamp(32px,4.6cqw,66px)] leading-[0.96] font-extrabold tracking-[-0.04em] text-white uppercase">
      {children}
    </h2>
  );
}

/** 19 px hero lead. */
export function HeroLead({ children }: { children: ReactNode }) {
  return <p className="m-0 max-w-[600px] text-[19px] leading-[1.6] text-soft">{children}</p>;
}

/** 16 px section body copy. */
export function Body({ children }: { children: ReactNode }) {
  return <p className="m-0 max-w-[560px] text-[16px] leading-[1.6] text-muted">{children}</p>;
}
