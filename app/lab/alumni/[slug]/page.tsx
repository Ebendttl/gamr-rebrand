import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { GraduateTile } from "@/components/AlumniGrid";
import { DoorPanel } from "@/components/DoorPanel";
import { Container } from "@/components/Container";
import { Eyebrow } from "@/components/Eyebrow";
import { Body, HeroLead } from "@/components/Heading";
import { Mono } from "@/components/Mono";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { TextLink } from "@/components/TextLink";
import { pageMetadata } from "@/lib/site";
import { GRADUATES, firstName, getGraduate, graduateHref, isDraft, otherGraduates } from "@/src/data/alumni";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GRADUATES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGraduate((await params).slug);
  if (!g) return {};
  const title = `${g.name} · Gamr Lab alumni`;
  const meta = pageMetadata(graduateHref(g.slug), title, g.headline);
  return {
    ...meta,
    title: { absolute: title },
    openGraph: { ...meta.openGraph, title, type: "profile" },
    twitter: { ...meta.twitter, title },
    // Drafts stay out of search until the graduate approves their profile.
    ...(isDraft(g) ? { robots: { index: false } } : {}),
  };
}

const SUBHEAD = "m-0 text-[length:clamp(24px,2.4cqw,32px)] leading-[1.05] font-extrabold tracking-[-0.03em] text-white uppercase";

export default async function AlumniProfilePage({ params }: Props) {
  const g = getGraduate((await params).slug);
  if (!g) notFound();

  return (
    <PageShell active="lab">
      <article>
        <header className="bg-black bg-grid">
          <Container className="flex flex-col gap-8 pt-10 pb-[clamp(56px,7cqw,104px)] md:pt-14">
            <div>
              <TextLink href="/lab#talent">← Alumni library</TextLink>
            </div>
            <div className="grid grid-cols-1 items-start gap-x-16 gap-y-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="relative aspect-[1/1] overflow-hidden border border-line bg-field">
                <Image
                  src={g.image}
                  alt={`${g.fullName}, ${g.role}`}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1280px) 460px, (min-width: 761px) 40vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: g.position ?? "center top" }}
                />
              </div>
              <div className="flex flex-col gap-6">
                <Eyebrow>Gamr Lab alumni</Eyebrow>
                <h1 className="m-0 text-[length:clamp(42px,6cqw,88px)] leading-[0.92] font-black tracking-[-0.045em] [overflow-wrap:anywhere] text-white uppercase">
                  {g.name}
                </h1>
                <Mono size={12} tone="blue">
                  {g.role}
                </Mono>
                <HeroLead>{g.headline}</HeroLead>
                <Body>{g.bio}</Body>
              </div>
            </div>
          </Container>
        </header>

        <Section tone="alt">
          <div className="grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
            <div className="flex flex-col gap-6">
              <h2 className={SUBHEAD}>What they’ve built</h2>
              <ul className="m-0 list-none border-b border-line p-0">
                {g.built.map((item) => (
                  <li key={item} className="flex items-baseline gap-4 border-t border-line py-3.5 text-[16px] leading-[1.5] text-white">
                    <span aria-hidden="true" className="h-0.5 w-4 flex-none -translate-y-1 bg-blue-text" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-6">
              <h2 className={SUBHEAD}>Skills</h2>
              <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
                {g.skills.map((skill) => (
                  <li
                    key={skill}
                    className="border border-line-strong px-3.5 py-2.5 font-mono text-[12px] font-bold tracking-[0.14em] text-white uppercase"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      </article>

      <section className="border-t border-line bg-black">
        <Container className="py-[clamp(56px,7cqw,96px)]">
          <div className="flex flex-wrap gap-4">
            <DoorPanel
              tone="blue"
              title={`Want to work with ${firstName(g)}?`}
              cta="Hire Talent"
              href={`/contact?intent=hire&alumni=${g.slug}`}
            />
          </div>
        </Container>
      </section>

      <Section tone="alt" label="More alumni">
        <SectionHeading eyebrow="Talent" title="More alumni." />
        <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3">
          {otherGraduates(g.slug).map((o, i) => (
            // Two fit a phone row; the third shows from tablet up.
            <GraduateTile
              key={o.slug}
              graduate={o}
              sizes="(max-width: 760px) 50vw, (max-width: 1280px) 33vw, 380px"
              className={i === 2 ? "hidden md:flex" : "flex"}
            />
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
