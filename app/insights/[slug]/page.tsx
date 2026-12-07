import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { ButtonGroup } from "@/components/ButtonGroup";
import { Container } from "@/components/Container";
import { DocTitle } from "@/components/Heading";
import { ImageBlock } from "@/components/ImageBlock";
import { Mono } from "@/components/Mono";
import { PageShell } from "@/components/PageShell";
import { QuoteBlock } from "@/components/QuoteBlock";
import { RowList } from "@/components/RowList";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Stat } from "@/components/Stat";
import { StoryCard } from "@/components/StoryCard";
import { TextLink } from "@/components/TextLink";
import { pageMetadata } from "@/lib/site";
import { STORIES, getStory, relatedStories, storyDateLabel, storyHref, type StoryBlock } from "@/lib/stories";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return STORIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = getStory((await params).slug);
  if (!story) return {};
  const meta = pageMetadata(storyHref(story.slug), story.title, story.description);
  const images = [{ url: story.src, alt: story.alt }];
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", images },
    twitter: { ...meta.twitter, images },
  };
}

const BODY = "m-0 max-w-[680px] text-[17px] leading-[1.7] text-soft";

function Block({ block }: { block: StoryBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="m-0 mt-6 text-[length:clamp(24px,2.4cqw,32px)] leading-[1.05] font-extrabold tracking-[-0.03em] text-white uppercase">
          {block.text}
        </h2>
      );
    case "p":
      return <p className={BODY}>{block.text}</p>;
    case "list":
      return (
        <ul className="m-0 max-w-[680px] list-none border-b border-line p-0">
          {block.items.map((item) => (
            <li key={item} className="flex items-baseline gap-4 border-t border-line py-3.5 text-[17px] leading-[1.5] text-white">
              <span aria-hidden="true" className="h-[7px] w-[7px] flex-none -translate-y-0.5 bg-blue-text" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "rows":
      return (
        <div className="max-w-[680px]">
          <RowList rows={block.rows} />
        </div>
      );
    case "stats":
      return (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {block.stats.map((s) => (
              <Stat key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
          {block.note && <Mono size={10}>{block.note}</Mono>}
          {block.measured && (
            <div className="mt-1 max-w-[680px] border-t border-line pt-4">
              <div className="mb-2">
                <Mono size={10}>How we measured</Mono>
              </div>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[14px] leading-[1.5] text-muted">
                {block.measured.map((m) => (
                  <li key={m.label}>
                    <span className="text-soft">{m.label}:</span> {m.note}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      );
    case "quote":
      return (
        <div className="mt-6">
          <QuoteBlock quote={block.quote} name={block.name} context={block.context} />
        </div>
      );
    case "images":
      return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {block.images.map((i) => (
            <ImageBlock key={i.src} src={i.src} alt={i.alt} className="border border-line md:h-[300px]" />
          ))}
        </div>
      );
    case "cta":
      return (
        <div className="mt-6">
          <ButtonGroup>
            {block.buttons.map((b, i) => (
              <Button key={b.label} href={b.href} variant={i === 0 ? "primary" : "ghost"}>
                {b.label}
              </Button>
            ))}
          </ButtonGroup>
        </div>
      );
  }
}

export default async function StoryPage({ params }: Props) {
  const story = getStory((await params).slug);
  if (!story) notFound();
  const related = relatedStories(story.slug);

  return (
    <PageShell active="company">
      <article>
        <header className="bg-black bg-grid">
          <Container className="flex flex-col gap-6 pt-10 pb-12 md:pt-14">
            <div>
              <TextLink href="/insights">← All insights</TextLink>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Mono size={12} tone="blue">
                {story.kind}
              </Mono>
              <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
              <Mono size={12}>{storyDateLabel(story)}</Mono>
              {story.campaign && (
                <>
                  <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
                  <Mono size={12}>{`Campaign: ${story.campaign}`}</Mono>
                </>
              )}
            </div>
            <div className="max-w-[1000px]">
              <DocTitle>{story.title}</DocTitle>
            </div>
          </Container>
        </header>
        <Container>
          <figure className="relative m-0">
            <ImageBlock
              src={story.src}
              alt={story.alt}
              preload
              sizes="(min-width: 1280px) 1120px, 100vw"
              className="border border-line md:h-[520px]"
              position={story.position}
            />
            {story.imageLabel && (
              <figcaption className="absolute bottom-3 left-3 border border-line-strong bg-black px-2.5 py-1.5">
                <Mono size={10} tone="white">
                  {story.imageLabel}
                </Mono>
              </figcaption>
            )}
          </figure>
        </Container>
        <Container className="flex flex-col gap-6 pt-12 pb-[clamp(56px,7cqw,104px)]">
          {story.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </Container>
      </article>

      <Section tone="alt" label="Related stories">
        <SectionHeading eyebrow="Insights" title="Related." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {related.map((s) => (
            <StoryCard key={s.slug} story={s} />
          ))}
        </div>
        <div className="mt-7">
          <TextLink href="/insights">All insights →</TextLink>
        </div>
      </Section>
    </PageShell>
  );
}
