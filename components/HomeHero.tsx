"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { ButtonGroup } from "./ButtonGroup";
import { Eyebrow } from "./Eyebrow";
import { HeroTitle } from "./Heading";
import { Icon } from "./Icon";
import { SmartLink } from "./SmartLink";
import styles from "./motion.module.css";

export type HeroChapter = { name: string; text: string; href: string };

const PORTRAIT = "(orientation: portrait)";
const REEL = {
  desktop: { src: "/assets/video/gamr-hero-reel.mp4", poster: "/assets/video/gamr-hero-reel-poster.jpg" },
  mobile: { src: "/assets/video/gamr-hero-reel-mobile.mp4", poster: "/assets/video/gamr-hero-reel-mobile-poster.jpg" },
};

/** Poster still, art-directed: portrait screens get the 9:16 cut's first frame, everything else the 16:9 one. */
function Poster() {
  const common = { alt: "", sizes: "100vw", quality: 75 };
  const {
    props: { srcSet: portrait },
  } = getImageProps({ ...common, src: REEL.mobile.poster, width: 720, height: 1280 });
  const {
    props: { srcSet: landscape, ...rest },
  } = getImageProps({ ...common, src: REEL.desktop.poster, width: 1920, height: 1080, preload: true, fetchPriority: "high" });
  return (
    <picture>
      <source media={PORTRAIT} srcSet={portrait} />
      <source srcSet={landscape} />
      <img {...rest} className="absolute inset-0 h-full w-full object-cover" />
    </picture>
  );
}

/**
 * Full-bleed home hero over a 13 s reel of Gamr players and events (cut from gamr.africa's intro and the Carven
 * activation film; see docs/build-notes.md). The poster paints first; the reel fades in once it is actually playing.
 * It never starts under prefers-reduced-motion or Save-Data, and the pause/play button always stops it (WCAG 2.2.2).
 * The chapter strip replaces the old carousel's slides 2–4 with direct links.
 */
export function HomeHero({
  eyebrow,
  line1,
  line2,
  copy,
  primary,
  secondary,
  chapters,
}: {
  eyebrow: string;
  line1: string;
  line2: string;
  copy: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  chapters: HeroChapter[];
}) {
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData) return;
    v.preload = "auto";
    void v.play().catch(() => undefined);
  }, []);

  // Progress line under the hero: follows the reel frame by frame while it plays.
  useEffect(() => {
    if (!playing) return;
    let id = 0;
    const tick = () => {
      const v = video.current;
      if (v && bar.current && v.duration) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing]);

  function toggle() {
    const v = video.current;
    if (!v) return;
    if (v.paused) void v.play().catch(() => undefined);
    else v.pause();
  }

  return (
    <section aria-label="Gamr" className="relative flex min-h-[calc(100svh-81px)] flex-col overflow-hidden bg-black md:min-h-[clamp(640px,calc(100svh-81px),900px)]">
      <div aria-hidden="true" className={cn(styles.pushIn, "absolute inset-0")}>
        <Poster />
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          tabIndex={-1}
          onPlaying={() => {
            setShown(true);
            setPlaying(true);
          }}
          onPause={() => setPlaying(false)}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out motion-reduce:transition-none",
            shown ? "opacity-100" : "opacity-0",
          )}
        >
          <source src={REEL.mobile.src} type="video/mp4" media={PORTRAIT} />
          <source src={REEL.desktop.src} type="video/mp4" />
        </video>
      </div>

      {/* Phones: text sits low, so shade the bottom hard and let the reel breathe up top. Desktop: dark left where the text sits. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[image:linear-gradient(0deg,rgba(0,0,0,0.96)_0%,rgba(0,0,0,0.82)_42%,rgba(0,0,0,0.3)_78%,rgba(0,0,0,0.45)_100%)] lg:bg-[image:linear-gradient(90deg,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.72)_40%,rgba(0,0,0,0.2)_72%,rgba(0,0,0,0.05)_100%),linear-gradient(0deg,#000000_0%,rgba(0,0,0,0)_38%)]"
      />

      <div data-hero-content="" className="relative mx-auto box-border flex w-full max-w-[1280px] flex-1 flex-col justify-end gap-5 px-[clamp(20px,5cqw,80px)] pt-12 pb-8 md:justify-center md:gap-7 md:pt-[72px] md:pb-12">
        <div className={styles.enter} style={{ animationDelay: "0.15s" }}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <div className={styles.reveal} style={{ animationDelay: "0.25s" }}>
          <HeroTitle line1={line1} line2={line2} fit />
        </div>
        <p className={cn(styles.enter, "m-0 max-w-[600px] text-[16px] leading-[1.55] text-soft md:text-[19px] md:leading-[1.6]")} style={{ animationDelay: "0.5s" }}>
          {copy}
        </p>
        <div className={styles.enter} style={{ animationDelay: "0.65s" }}>
          <ButtonGroup>
            <Button href={primary.href}>{primary.label}</Button>
            <Button href={secondary.href} variant="ghost">
              {secondary.label}
            </Button>
          </ButtonGroup>
        </div>
      </div>

      <div data-hero-strip="" className={cn(styles.enter, "relative border-t border-white/15 bg-black/35 backdrop-blur-sm")} style={{ animationDelay: "0.85s" }}>
        <span aria-hidden="true" ref={bar} className="absolute -top-px left-0 h-0.5 w-full origin-left scale-x-0 bg-blue" />
        <div className="mx-auto box-border flex max-w-[1280px] items-stretch justify-end px-[clamp(20px,5cqw,80px)] lg:justify-between">
          <nav aria-label="What Gamr does" className="hidden flex-1 lg:grid lg:grid-cols-4">
            {chapters.map((c, i) => (
              <SmartLink
                key={c.name}
                href={c.href}
                className="group relative box-border flex flex-col gap-1.5 border-l border-white/15 py-5 pr-4 pl-5 no-underline first:border-l-0 first:pl-0"
              >
                <span aria-hidden="true" className="absolute -top-px right-0 left-0 h-0.5 origin-left scale-x-0 bg-red transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none" />
                <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-blue-text uppercase">
                  {String(i + 1).padStart(2, "0")} · {c.name}
                </span>
                <span className="flex items-center gap-2 text-[14px] leading-[1.4] text-soft group-hover:text-white">
                  {c.text}
                  <Icon name="chevronRight" size={16} className="block flex-none opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
              </SmartLink>
            ))}
          </nav>
          <div className="flex items-center py-4 lg:pl-6">
            <button
              type="button"
              aria-label={playing ? "Pause background video" : "Play background video"}
              onClick={toggle}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-none border-2 border-line-strong bg-black/60 p-0 text-white hover:border-white"
            >
              <Icon name={playing ? "pause" : "play"} size={20} className="block" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
