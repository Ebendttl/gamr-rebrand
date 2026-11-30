"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/cn";
import type { ImageSrc } from "@/lib/images";
import { Button } from "./Button";
import { ButtonGroup } from "./ButtonGroup";
import { Eyebrow } from "./Eyebrow";
import { HeroTitle } from "./Heading";
import { Icon, type IconName } from "./Icon";

export type HeroSlide = {
  /** Short name used in the dot labels, e.g. "Games". */
  name: string;
  eyebrow: string;
  line1: string;
  line2: string;
  copy: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  src: ImageSrc;
  position?: string;
  /** Honesty label on the artwork, e.g. "Concept illustration". */
  imageLabel?: string;
};

const INTERVAL_MS = 6000;
const SWIPE_PX = 40;

function ControlButton({ icon, label, onClick }: { icon: IconName; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-none border-2 border-line-strong bg-black/60 p-0 text-white hover:border-white"
    >
      <Icon name={icon} size={20} className="block" />
    </button>
  );
}

/**
 * Full-bleed home hero: crossfading slides with arrows, dots, swipe, arrow keys and a pause/play button.
 * Autoplays every 6 s, pauses on hover or focus, never autoplays under prefers-reduced-motion. Slide 1's image is
 * preloaded; the others load once the page has loaded, one slide ahead of the one showing.
 */
export function HeroCarousel({ slides, label }: { slides: HeroSlide[]; label: string }) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set([0]));
  const start = useRef<{ x: number; y: number } | null>(null);

  const playing = !stopped && !reduced;
  const advancing = playing && !hovered && !focused;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Fetch the next slide's image only after the page (and slide 1's image) has finished loading.
  useEffect(() => {
    const warm = () => setLoaded((s) => new Set([...s, index, (index + 1) % count]));
    if (document.readyState === "complete") warm();
    else {
      window.addEventListener("load", warm, { once: true });
      return () => window.removeEventListener("load", warm);
    }
  }, [index, count]);

  useEffect(() => {
    if (!advancing) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [advancing, index, count]);

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  function onKeyDown(e: KeyboardEvent<HTMLElement>) {
    // Arrow keys move slides when focus is on the carousel or its controls, not inside a slide's buttons.
    if ((e.target as HTMLElement).closest("[data-slide-content]")) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  }

  function onPointerDown(e: PointerEvent<HTMLElement>) {
    start.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY };
  }

  function onPointerUp(e: PointerEvent<HTMLElement>) {
    const from = start.current;
    start.current = null;
    if (!from) return;
    const dx = e.clientX - from.x;
    if (Math.abs(dx) >= SWIPE_PX && Math.abs(dx) > Math.abs(e.clientY - from.y)) go(index + (dx < 0 ? 1 : -1));
  }

  const current = slides[index];

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (start.current = null)}
      className="relative grid touch-pan-y overflow-hidden bg-black"
    >
      {slides.map((s, i) => {
        const active = i === index;
        return (
          <div
            key={s.name}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={!active}
            inert={!active}
            className={cn(
              "relative flex min-h-[calc(100svh-81px)] flex-col transition-[opacity,visibility] duration-700 ease-in-out [grid-area:1/1] motion-reduce:transition-none md:min-h-[clamp(640px,calc(100svh-81px),880px)]",
              active ? "visible z-[1] opacity-100" : "invisible opacity-0",
            )}
          >
            <div aria-hidden="true" className="absolute inset-0">
              {loaded.has(i) && (
                <Image
                  src={s.src}
                  alt=""
                  fill
                  preload={i === 0}
                  fetchPriority={i === 0 ? "high" : "low"}
                  loading={i === 0 ? undefined : "lazy"}
                  sizes="100vw"
                  quality={60}
                  className="object-cover"
                  style={{ objectPosition: s.position ?? "center" }}
                />
              )}
              {/* Phones and tablets: strong, mostly even shade (text spans the width); desktop: dark left where the text sits. */}
              <div className="absolute inset-0 bg-[image:linear-gradient(0deg,rgba(0,0,0,0.94)_0%,rgba(0,0,0,0.86)_55%,rgba(0,0,0,0.55)_100%)] lg:bg-[image:linear-gradient(90deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.8)_42%,rgba(0,0,0,0.35)_72%,rgba(0,0,0,0.15)_100%),linear-gradient(0deg,#000000_0%,rgba(0,0,0,0)_35%)]" />
              {s.imageLabel && (
                <span className="absolute top-4 right-4 border border-line-strong bg-black px-2.5 py-1.5 font-mono text-[10px] font-bold tracking-[0.16em] text-white uppercase md:top-6 md:right-6">
                  {s.imageLabel}
                </span>
              )}
            </div>
            <div
              data-slide-content=""
              className="relative mx-auto box-border flex w-full max-w-[1280px] flex-1 flex-col justify-end gap-5 px-[clamp(20px,5cqw,80px)] pt-12 pb-[96px] md:justify-center md:gap-7 md:pt-[72px] md:pb-[120px]"
            >
              <Eyebrow>{s.eyebrow}</Eyebrow>
              <HeroTitle line1={s.line1} line2={s.line2} as={i === 0 ? "h1" : "h2"} fit />
              <p className="m-0 max-w-[600px] text-[16px] leading-[1.55] text-soft md:text-[19px] md:leading-[1.6]">{s.copy}</p>
              <ButtonGroup>
                <Button href={s.primary.href}>{s.primary.label}</Button>
                <Button href={s.secondary.href} variant="ghost">
                  {s.secondary.label}
                </Button>
              </ButtonGroup>
            </div>
          </div>
        );
      })}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2]">
        <div className="pointer-events-auto mx-auto box-border flex max-w-[1280px] items-center justify-between gap-4 px-[clamp(20px,5cqw,80px)] pb-6 md:pb-10">
          <div className="flex items-center" role="group" aria-label="Choose a slide">
            {slides.map((s, i) => (
              <button
                key={s.name}
                type="button"
                aria-label={`Slide ${i + 1} of ${count}: ${s.name}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
                className="group inline-flex h-11 w-9 cursor-pointer items-center justify-center rounded-none border-0 bg-transparent p-0"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "block h-1 transition-[width,background-color] duration-300 motion-reduce:transition-none",
                    i === index ? "w-7 bg-blue-text" : "w-2.5 bg-line-strong group-hover:bg-white",
                  )}
                />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ControlButton icon="chevronLeft" label="Previous slide" onClick={() => go(index - 1)} />
            <ControlButton icon="chevronRight" label="Next slide" onClick={() => go(index + 1)} />
            <ControlButton
              icon={playing ? "pause" : "play"}
              label={playing ? "Pause slideshow" : "Play slideshow"}
              onClick={() => {
                if (reduced) {
                  setReduced(false);
                  setStopped(false);
                } else setStopped((v) => !v);
              }}
            />
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live={advancing ? "off" : "polite"} aria-atomic="true">
        {current ? `Slide ${index + 1} of ${count}: ${current.line1} ${current.line2}` : ""}
      </p>
    </section>
  );
}
