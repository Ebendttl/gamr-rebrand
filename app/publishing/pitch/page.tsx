import { PitchForm } from "@/components/forms/PitchForm";
import { Eyebrow } from "@/components/Eyebrow";
import { HeroLead, HeroTitle } from "@/components/Heading";
import { Mono } from "@/components/Mono";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { TextLink } from "@/components/TextLink";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/publishing/pitch",
  "Pitch a game",
  "Pitch your game to Gamr Publishing: a short multi-step form that goes straight to the publishing team.",
);

const NOTES = [
  {
    label: "Before you start",
    text: "Check your game against the criteria. Projects that are too early can be referred to the Lab.",
    link: { label: "Our criteria →", href: "/publishing#criteria" },
  },
  {
    label: "Confidential",
    text: "Pitches are reviewed only by Gamr’s publishing team and are never shared outside Gamr without your permission.",
  },
  {
    label: "What happens next",
    text: "We confirm every submission and aim to give you a first decision within a few weeks.",
  },
];

export default function PitchPage() {
  return (
    <PageShell active="publishing">
      <section className="bg-black bg-grid">
        <div className="mx-auto box-border flex max-w-[1280px] flex-col gap-6 px-[clamp(20px,5cqw,80px)] pt-10 pb-14 md:pt-[72px]">
          <div>
            <TextLink href="/publishing">← Publishing</TextLink>
          </div>
          <Eyebrow>Gamr Publishing</Eyebrow>
          <HeroTitle line1="Pitch" line2="a game." />
          <HeroLead>A short multi-step form. Have these ready before you start; your pitch goes straight to the publishing team.</HeroLead>
        </div>
      </section>

      <Section tone="alt">
        <div className="flex flex-wrap gap-x-[72px] gap-y-12">
          <div className="flex-[1.6_1_520px]">
            <PitchForm />
          </div>
          <aside className="flex flex-[1_1_300px] flex-col gap-0 self-start border-b border-line" aria-label="About pitching">
            {NOTES.map((n) => (
              <div key={n.label} className="flex flex-col gap-2.5 border-t border-line py-5">
                <Mono tone="blue">{n.label}</Mono>
                <p className="m-0 text-[15px] leading-[1.6] text-muted">{n.text}</p>
                {n.link && (
                  <div>
                    <TextLink href={n.link.href}>{n.link.label}</TextLink>
                  </div>
                )}
              </div>
            ))}
          </aside>
        </div>
      </Section>
    </PageShell>
  );
}
