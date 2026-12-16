import { pageMetadata } from "@/lib/site";
import { AlumniGrid } from "@/components/AlumniGrid";
import { Badge, type BadgeTone } from "@/components/Badge";
import { Button, type ButtonVariant } from "@/components/Button";
import { ButtonGroup } from "@/components/ButtonGroup";
import { Card } from "@/components/Card";
import { CardTitle } from "@/components/CardTitle";
import { Eyebrow } from "@/components/Eyebrow";
import { HeroLead, HeroTitle } from "@/components/Heading";
import { HeroImage } from "@/components/HeroImage";
import { HeroVideo } from "@/components/HeroVideo";
import type { IconName } from "@/components/Icon";
import { IconBox } from "@/components/IconBox";
import { ImageBlock } from "@/components/ImageBlock";
import { Mono } from "@/components/Mono";
import { PageShell } from "@/components/PageShell";
import { RowList, type Row } from "@/components/RowList";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Stat } from "@/components/Stat";
import { TextLink } from "@/components/TextLink";
import { img } from "@/lib/images";
import { LAB_TRAINED_SOURCE } from "@/src/config/stats";

type Feature = { icon: IconName; title: string; text: string };

const STATS = [
  { value: "1,350+", label: "People trained", source: LAB_TRAINED_SOURCE },
  { value: "4", label: "Lab partners", source: "French Embassy, NSC, HP, Unreal Engine" },
  { value: "20.03.25", label: "Lab opened at the University of Lagos", source: "UNILAG Guest Houses, Akoka" },
];

const APPROACH: Feature[] = [
  { icon: "book", title: "Practical learning", text: "Learning by building, not by lecture." },
  { icon: "message", title: "Mentorship", text: "Guidance from people who make games." },
  { icon: "bolt", title: "Production sprints", text: "Short team sprints that end in something playable." },
  { icon: "folder", title: "Portfolio projects", text: "Work you can show." },
  { icon: "briefcase", title: "Industry pathways", text: "Links to real opportunities in games." },
];

const PROGRAMMES: { tone: BadgeTone; status: string; title: string; rows: Row[]; cta: string; variant: ButtonVariant }[] = [
  {
    tone: "live",
    status: "Applications open",
    title: "The Lab waitlist",
    rows: [
      { label: "Format", value: "Rolling, all year" },
      { label: "For", value: "Aspiring game developers, designers and artists" },
      { label: "Closes", value: "Always open" },
    ],
    cta: "Join the Waitlist",
    variant: "primary",
  },
  {
    tone: "dev",
    status: "Opening soon",
    title: "Game Development Pathways",
    rows: [
      { label: "Format", value: "Unreal Engine, Unity or Godot" },
      { label: "Tracks", value: "Design, development, art & animation, UI/UX" },
      { label: "Opens", value: "Next intake to be announced" },
    ],
    cta: "Get Notified",
    variant: "ghost",
  },
  {
    tone: "closed",
    status: "Applications closed",
    title: "Build Africa on Roblox",
    rows: [
      { label: "Format", value: "2 months: player → builder → creator" },
      { label: "For", value: "Young Africans, mostly students" },
      { label: "Next cohort", value: "To be announced" },
    ],
    cta: "Join the Waitlist",
    variant: "ghost",
  },
];

const SKILLS: Feature[] = [
  { icon: "layers", title: "Game design", text: "Core loops, levels and player experience." },
  { icon: "code", title: "Roblox and Luau", text: "Scripting and building on Roblox." },
  { icon: "cube", title: "3D worlds", text: "Modelling and environment building." },
  { icon: "users", title: "Production and teamwork", text: "Shipping as a team, on a schedule." },
  { icon: "spark", title: "Creative technology", text: "Tools and practice around games." },
];

const PARTNERSHIPS: Feature[] = [
  { icon: "money", title: "Sponsor a cohort", text: "Fund places on a programme." },
  { icon: "institution", title: "Host a programme", text: "Bring a Lab programme to your institution." },
  { icon: "search", title: "Hire talent", text: "Meet graduates who have built and shipped work." },
];

const DEMO_DAY_PHOTOS = [
  {
    src: img.baorPitch,
    alt: "Presenter speaking on a microphone during Build Africa on Roblox Demo Day in front of glowing gaming PCs and the Gamr Studios wall sign",
    caption: "Live project pitches at the Lab",
    position: "center 25%",
  },
  {
    src: img.baorAfrodrive,
    alt: "Graduate presenting the AfroDrive Roblox build on the main screen during Demo Day",
    caption: "Presenting AfroDrive in Roblox Studio",
    position: "center 32%",
  },
  {
    src: img.baorBuild,
    alt: "Build Africa on Roblox developer working in Roblox Studio on a laptop at a Lab workstation",
    caption: "Building inside Roblox Studio",
    position: "center 25%",
  },
  {
    src: img.baorCohort,
    alt: "Build Africa on Roblox Demo Day cohort and team gathered in front of the Demo Day screen at Gamr Studios",
    caption: "Demo Day cohort at Gamr Lab",
    position: "center 45%",
  },
];

const LAB_HIGHLIGHTS = [
  {
    tag: "Cohort 2 · 1:06",
    title: "Build Africa on Roblox",
    description: "Participants and mentors share what the second cohort of Build Africa on Roblox built at Gamr Lab.",
    src: "/assets/video/baor-2nd-cohort.mp4",
    poster: "/assets/video/baor-2nd-cohort-poster.jpg",
    label: "Build Africa on Roblox second cohort recap video with sound",
    cta: { label: "Join the Lab waitlist →", href: "/contact?intent=lab" },
  },
  {
    tag: "Lab visit · 1:00",
    title: "U.S. Consulate at Gamr Lab",
    description: "Highlights from the U.S. Consulate visit to Gamr Lab: workstations, student game demos and training programmes.",
    src: "/assets/video/us-consulate-visit.mp4",
    poster: "/assets/video/us-consulate-visit-poster.jpg",
    label: "U.S. Consulate visit to Gamr Lab video with sound",
    cta: { label: "Partner with the Lab →", href: "/lab#partner" },
  },
];

function RecapVideo({ src, poster, label, className = "" }: { src: string; poster: string; label: string; className?: string }) {
  return (
    <div className={`aspect-[9/16] overflow-hidden bg-black ${className}`}>
      <video controls playsInline preload="none" poster={poster} aria-label={label} className="block h-full w-full object-cover">
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}

function FeatureCard({ icon, title, text }: Feature) {
  return (
    <Card>
      <IconBox name={icon} />
      <CardTitle>{title}</CardTitle>
      <p className="m-0 max-w-[520px] text-[15px] leading-[1.6] text-muted">{text}</p>
    </Card>
  );
}

export const metadata = pageMetadata(
  "/lab",
  "Lab",
  "Turn players into builders. Programmes that take people from playing games to building them, at the Lab, University of Lagos.",
);

export default function LabPage() {
  return (
    <PageShell active="lab">
      <section className="relative overflow-hidden bg-black bg-grid">
        <HeroImage src={img.labDesk} className="md:w-[60%]" position="62% 45%" />
        <div className="relative mx-auto box-border flex max-w-[1280px] flex-col justify-end gap-7 px-[clamp(20px,5cqw,80px)] pt-10 pb-14 md:min-h-[600px] md:pt-[72px] md:pb-[72px]">
          <div className="flex-[1_1_40px]" />
          <Eyebrow>Lab · by Gamr Studios</Eyebrow>
          <HeroTitle line1="Turn players" line2="into builders." />
          <HeroLead>Programmes that take people from playing games to building them.</HeroLead>
          <ButtonGroup>
            <Button href="/lab#programmes">Apply Now</Button>
            <Button href="/lab#partner" variant="ghost">
              Partner With Us
            </Button>
          </ButtonGroup>
        </div>
      </section>

      <Section tone="alt">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {STATS.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="What the Lab is"
          title="A practical route into making games."
          lead="Gaming PCs, VR stations, motion capture and an esports arena at the University of Lagos."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          {APPROACH.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <ImageBlock
            src={img.labTalk}
            alt="Photo of a session at the Lab, with a speaker presenting to guests at the workstations"
            className="border border-line md:h-[380px]"
            position="center 45%"
          />
          <ImageBlock
            src={img.labEmpty}
            alt="Photo of the Lab room: rows of workstations in front of a game-themed mural"
            className="border border-line md:h-[380px]"
            position="center 55%"
          />
        </div>
      </Section>

      <Section tone="alt" id="programmes">
        <SectionHeading eyebrow="Programmes" title="Open, opening soon and closed." lead="Know exactly when to apply." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_200px]">
          {PROGRAMMES.map((p) => (
            <article key={p.title} className="flex flex-col gap-4.5 border border-line bg-surface p-7">
              <Badge tone={p.tone}>{p.status}</Badge>
              <CardTitle size={26}>{p.title}</CardTitle>
              <RowList rows={p.rows} />
              <div className="mt-auto">
                <Button href="/contact?intent=lab" variant={p.variant}>
                  {p.cta}
                </Button>
              </div>
            </article>
          ))}
          {/* Sits beside the Build Africa on Roblox card (last programme). */}
          <figure className="m-0 flex flex-col items-center gap-3 md:items-stretch">
            <div className="aspect-[368/656] w-[min(220px,60vw)] overflow-hidden border-2 border-line-strong bg-black md:w-full md:max-w-[220px] lg:max-w-none">
              <HeroVideo
                src="/assets/video/build-africa-on-roblox.mp4"
                poster="/assets/video/build-africa-on-roblox-poster.jpg"
                label="Gamr Studios introduces Build Africa on Roblox"
              />
            </div>
            <figcaption>
              <Mono size={10}>Gamr Studios · Build Africa on Roblox</Mono>
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section id="demo-day">
        <SectionHeading
          eyebrow="Demo Day"
          title="Inside Build Africa on Roblox."
          lead="Participants pitch playable builds, share live demos and receive certificates at Gamr Lab."
        />
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
          <figure className="m-0 flex w-full max-w-[320px] flex-col gap-3">
            <RecapVideo
              src="/assets/video/baor-demo-day.mp4"
              poster="/assets/video/baor-demo-day-poster.jpg"
              label="Build Africa on Roblox Demo Day recap video with audio"
              className="border border-line"
            />
            <figcaption>
              <Mono size={10}>Demo Day recap · Play with sound (1:35)</Mono>
            </figcaption>
          </figure>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {DEMO_DAY_PHOTOS.map((photo) => (
              <figure key={photo.caption} className="m-0 flex flex-col border border-line bg-surface">
                <ImageBlock
                  src={photo.src}
                  alt={photo.alt}
                  sizes="(min-width: 1025px) 28vw, (min-width: 761px) 45vw, 100vw"
                  className="border-b border-line md:h-[255px]"
                  position={photo.position}
                />
                <figcaption className="px-3.5 py-3">
                  <Mono size={10}>{photo.caption}</Mono>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="alt" id="highlights">
        <SectionHeading
          eyebrow="Cohorts & visits"
          title="More from the Lab."
          lead="Cohort reflections and visitors seeing what young developers are building."
        />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {LAB_HIGHLIGHTS.map((item) => (
            <article key={item.title} className="flex flex-col border border-line bg-surface md:flex-row">
              <div className="w-full flex-none border-b border-line md:w-[215px] md:border-r md:border-b-0">
                <RecapVideo src={item.src} poster={item.poster} label={item.label} />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-7">
                <Mono size={10} tone="blue">
                  {item.tag}
                </Mono>
                <CardTitle size={26}>{item.title}</CardTitle>
                <p className="m-0 max-w-[360px] text-[15px] leading-[1.6] text-muted">{item.description}</p>
                <div className="mt-auto pt-2">
                  <TextLink href={item.cta.href}>{item.cta.label}</TextLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Skills and pathways" title="What you learn to do." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          {SKILLS.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </Section>

      <Section tone="alt" id="talent">
        <SectionHeading eyebrow="Talent" title="The alumni library." lead="Graduates, their skills and what they’ve built." />
        <AlumniGrid />
        <div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <p className="m-0 max-w-[620px] text-[14px] leading-[1.6] text-muted">
            Profiles appear only with each graduate’s consent. Stories are drafted with AI and approved by the graduate before publishing.
          </p>
          <Button href="/contact?intent=hire">Hire Talent</Button>
        </div>
      </Section>

      <Section id="partner">
        <SectionHeading eyebrow="Work with the Lab" title="Partner with us." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PARTNERSHIPS.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
        <div className="mt-8">
          <Button href="/contact?intent=hire">Hire Talent</Button>
        </div>
      </Section>
    </PageShell>
  );
}
