"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { STORY_FILTERS, type Story } from "@/lib/stories";
import { buttonClasses } from "./Button";
import { StoryCard } from "./StoryCard";

const PAGE_SIZE = 6;

/**
 * Type filter (toggle buttons) and the story grid it filters. `/insights?type=case-studies` preselects a filter.
 * "Load More" appears only when the current filter has more than six stories.
 */
export function InsightsGrid({ stories }: { stories: Story[] }) {
  const [active, setActive] = useState(0);
  const [limit, setLimit] = useState(PAGE_SIZE);

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("type");
    const i = STORY_FILTERS.findIndex((f) => f.key === wanted);
    if (i > 0) setActive(i);
  }, []);

  const kind = STORY_FILTERS[active]?.kind;
  const shown = kind ? stories.filter((s) => s.kind === kind) : stories;

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2.5" role="group" aria-label="Filter by type">
        {STORY_FILTERS.map((f, i) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setLimit(PAGE_SIZE);
            }}
            className={cn(
              "min-h-11 cursor-pointer rounded-none border-2 px-4.5 py-0 font-sans text-[13px] font-bold tracking-[0.08em] uppercase",
              i === active ? "border-white bg-white text-black" : "border-line-strong bg-transparent text-white",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {`Showing ${Math.min(shown.length, limit)} of ${shown.length} ${shown.length === 1 ? "story" : "stories"}`}
      </p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {shown.slice(0, limit).map((s) => (
          <StoryCard key={s.slug} story={s} />
        ))}
      </div>
      {shown.length > limit && (
        <div className="mt-10 flex justify-center">
          <button type="button" className={`${buttonClasses("ghost")} cursor-pointer`} onClick={() => setLimit((l) => l + PAGE_SIZE)}>
            Load More
          </button>
        </div>
      )}
    </>
  );
}
