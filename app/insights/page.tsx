import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { Eyebrow } from "@/components/Eyebrow";
import { HeroTitle } from "@/components/Heading";
import { ImageBlock } from "@/components/ImageBlock";
import { InsightsGrid } from "@/components/InsightsGrid";
import { Mono } from "@/components/Mono";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { img } from "@/lib/images";
import { FEATURED_SLUG, STORIES, storyHref } from "@/lib/stories";

export const metadata = pageMetadata(
  "/insights",
  "Insights",
  "Notes from the build: case studies, articles and game launches from across Gamr.",
);

export default function InsightsPage() {
  return (
    <PageShell active="company">
      <section className="bg-black bg-grid">
        <div className="mx-auto box-border flex max-w-[1280px] flex-col gap-6 px-[clamp(20px,5cqw,80px)] pt-[96px] pb-16">
          <Eyebrow>Company · Insights</Eyebrow>
          <HeroTitle line1="Notes from" line2="the build." />
          <p className="m-0 max-w-[560px] text-[19px] leading-[1.6] text-soft">
            Case studies, articles and game launches from across Gamr.
          </p>
        </div>
      </section>

      <Section>
        <Link className="flex flex-wrap border border-line bg-surface" href={storyHref(FEATURED_SLUG)}>
          <div className="flex-[1.4_1_460px]">
            <ImageBlock
              src={img.labTalk}
              alt="Photo of a session at the Lab, University of Lagos"
              preload
              sizes="(min-width: 761px) 60vw, 100vw"
              className="md:h-[440px]"
              position="center 45%"
            />
          </div>
          <div className="flex flex-[1_1_360px] flex-col justify-center gap-4.5 p-[clamp(28px,4cqw,48px)]">
            <Mono tone="blue">Featured · News</Mono>
            <div className="text-[length:clamp(28px,3.4cqw,46px)] leading-[1] font-extrabold tracking-[-0.035em] text-white uppercase">
              To build games that are African made and globally played
            </div>
            <p className="m-0 max-w-[420px] text-[16px] leading-[1.6] text-muted">
              The Lab formally opened on 20 March 2025 at the UNILAG Guest Houses, Akoka, Lagos.
            </p>
            <Mono>Gamr · Published Mar 2025</Mono>
          </div>
        </Link>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Latest" title="New from Gamr." />
        <InsightsGrid stories={STORIES} />
      </Section>
    </PageShell>
  );
}
