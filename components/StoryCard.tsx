import Link from "next/link";
import { storyDateLabel, storyHref, type Story } from "@/lib/stories";
import { CardTitle } from "./CardTitle";
import { ImageBlock } from "./ImageBlock";
import { Mono } from "./Mono";

/** Insights card: image, type, title and date; the whole card links to the story page. */
export function StoryCard({ story }: { story: Story }) {
  return (
    <Link className="flex flex-col border border-line bg-surface" href={storyHref(story.slug)}>
      <ImageBlock
        src={story.src}
        alt={story.alt}
        sizes="(min-width: 761px) 33vw, 100vw"
        className="border-b border-line md:h-[200px]"
        position={story.position}
      />
      <div className="flex flex-col gap-3 p-6">
        <Mono tone="blue">{story.kind}</Mono>
        <CardTitle size={20}>{story.title}</CardTitle>
        <Mono>{storyDateLabel(story)}</Mono>
      </div>
    </Link>
  );
}
