import { pageMetadata } from "@/lib/site";
import { Badge, type BadgeTone } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ButtonGroup } from "@/components/ButtonGroup";
import { Card } from "@/components/Card";
import { CardTitle } from "@/components/CardTitle";
import { DoorPanel } from "@/components/DoorPanel";
import { Eyebrow } from "@/components/Eyebrow";
import { Body, H2 } from "@/components/Heading";
import { HeroCarousel, type HeroSlide } from "@/components/HeroCarousel";
import { Icon, type IconName } from "@/components/Icon";
import { IconBox } from "@/components/IconBox";
import { ImageBlock } from "@/components/ImageBlock";
import { LogoMarquee, type Logo } from "@/components/LogoMarquee";
import { Mono } from "@/components/Mono";
import { PageShell } from "@/components/PageShell";
import { QuoteBlock } from "@/components/QuoteBlock";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Stat } from "@/components/Stat";
import { StoryCard } from "@/components/StoryCard";
import { TextLink } from "@/components/TextLink";
import { img, type ImageSrc } from "@/lib/images";
import { STORIES } from "@/lib/stories";
import { LAB_TRAINED_SOURCE } from "@/src/config/stats";

const LOGOS: Logo[] = [
  { name: "Google", src: "/assets/logos/google-white.png", width: 94, height: 96 },
  { name: "Techstars", src: "/assets/logos/techstars-white.png", width: 533, height: 96 },
  { name: "Logitech", src: "/assets/logos/logitech-white.png", width: 320, height: 96 },
  { name: "Ballantine’s", src: "/assets/logos/ballantines-white.png", width: 388, height: 96 },
  { name: "Spotify", src: "/assets/logos/spotify-white.png", width: 257, height: 82 },
  { name: "Lenovo", src: "/assets/logos/lenovo-white.png", width: 384, height: 96 },
  { name: "Carven", src: "/assets/logos/carven-white.png", width: 438, height: 96 },
  { name: "Nivea", src: "/assets/logos/nivea-white.png", width: 96, height: 96 },
  { name: "Golden Penny", src: "/assets/logos/goldenpenny-white.png", width: 61, height: 96 },
];

const SLIDES: HeroSlide[] = [
  {
    name: "Games",
    eyebrow: "Gamr Games & Publishing",
    line1: "Games from Africa.",
    line2: "Played everywhere.",
    copy: "Gamr creates original games and selectively partners with African studios to fund, finish, launch and grow distinctive titles.",
    primary: { label: "Explore Our Games", href: "/games" },
    secondary: { label: "Pitch a Game", href: "/publishing#pitch" },
    src: img.afro,
    position: "70% center",
    imageLabel: "Illustration",
  },
  {
    name: "Publishing",
    eyebrow: "Publishing",
    line1: "Built in Africa.",
    line2: "Ready for the world.",
    copy: "Gamr helps African studios fund, finish, launch and grow their games.",
    primary: { label: "Pitch a Game", href: "/publishing#pitch" },
    secondary: { label: "Our Criteria", href: "/publishing#criteria" },
    src: img.crossroads,
    position: "65% center",
    imageLabel: "Concept illustration",
  },
  {
    name: "Gamr Lab",
    eyebrow: "Gamr Lab",
    line1: "Turn players",
    line2: "into builders.",
    copy: "Practical programmes that take people from playing games to building them.",
    primary: { label: "Explore Programmes", href: "/lab#programmes" },
    secondary: { label: "Partner With the Lab", href: "/lab#partner" },
    src: img.labDesk,
    position: "62% 45%",
  },
  {
    name: "For Brands · Esports",
    eyebrow: "For Brands · Esports",
    line1: "Help your brand",
    line2: "belong in gaming.",
    copy: "Strategy, playable experiences, creators, esports and live activation.",
    primary: { label: "Brief Us", href: "/for-brands#brief" },
    secondary: { label: "View Case Studies", href: "/for-brands#work" },
    src: img.esports,
    position: "55% 45%",
  },
];

const PARTS: { icon: IconName; tag: string; title: string; text: string; link: string; href: string }[] = [
  {
    icon: "gamepad",
    tag: "Identity",
    title: "Games",
    text: "Original games from Gamr Studios, built for Roblox, mobile, web and other platforms.",
    link: "Explore our games →",
    href: "/games",
  },
  {
    icon: "rocket",
    tag: "Publishing",
    title: "Publishing",
    text: "A selective route that helps African studios fund, finish, launch and grow their games.",
    link: "Our criteria →",
    href: "/publishing#criteria",
  },
  {
    icon: "book",
    tag: "Talent pipeline",
    title: "Lab",
    text: "Practical programmes that take people from playing games to building them.",
    link: "Explore the Lab →",
    href: "/lab",
  },
  {
    icon: "target",
    tag: "For brands",
    title: "Managed Services",
    text: "Strategy, playable experiences, creators, esports and live activation for brands and agencies.",
    link: "Brief us →",
    href: "/for-brands#brief",
  },
];

const GAMES: {
  title: string;
  src: ImageSrc;
  alt: string;
  tone: BadgeTone;
  status: string;
  text: string;
  meta: string;
  cta?: { label: string; href: string };
}[] = [
  {
    title: "AfroDrive",
    src: img.afro,
    alt: "AfroDrive illustration: a yellow bus on an African city street",
    tone: "live",
    status: "Live on Roblox",
    text: "Start your journey as a local bus driver and build your own transport empire across vibrant African-inspired cities.",
    meta: "A Gamr Original · By Gamr Studios · Illustration",
    cta: { label: "Play on Roblox", href: "https://www.roblox.com/games/122444818290399" },
  },
  {
    title: "My City Life",
    src: img.mcl1,
    alt: "My City Life screenshot: a player outside their room near 74th St in Jackson Heights",
    tone: "live",
    status: "Live on web",
    text: "A free life sim in a low-poly New York City: hustle, commute, make rent and vote alongside real players.",
    meta: "A Gamr Original · Web · mycitylife.gg",
    cta: { label: "Play in Browser", href: "https://mycitylife.gg/" },
  },
  {
    title: "Crossroads: Lagos Stories",
    src: img.crossroads,
    alt: "Crossroads: Lagos Stories concept illustration",
    tone: "dev",
    status: "In development",
    text: "A narrative game of decision-based storytelling, drawn from the lives of young Nigerians.",
    meta: "A Gamr Original · Concept illustration · No release date",
  },
];

const LANES = [
  { title: "Gamr Originals", tag: "A Gamr Original", text: "Games initiated and controlled by Gamr, built by Gamr Studios." },
  {
    title: "Publishing Partners",
    tag: "Published by Gamr",
    text: "Games from independent African studios. Studios normally keep their underlying IP; publishing rights are agreed by platform, territory and term.",
  },
  {
    title: "Co-development",
    tag: "Developed with Gamr Studios",
    text: "Games built together, with responsibilities and rights agreed project by project.",
  },
];

const SUPPORT: { icon: IconName; title: string; text: string }[] = [
  { icon: "money", title: "Fund", text: "Milestone funding where approved." },
  { icon: "checkCircle", title: "Finish", text: "Production support, playtesting and QA coordination." },
  { icon: "rocket", title: "Launch", text: "Positioning, marketing and store release." },
  { icon: "trendUp", title: "Grow", text: "Analytics, live operations and lifecycle planning." },
];

const CAPABILITIES: { icon: IconName; title: string; text: string }[] = [
  { icon: "bulb", title: "Strategy and insight", text: "Gaming strategy and audience understanding for your market." },
  { icon: "gamepad", title: "Branded games", text: "Branded games and Roblox experiences." },
  { icon: "trophy", title: "Esports and tournaments", text: "Tournament and esports operations." },
  { icon: "users", title: "Creators and community", text: "Creator and community campaigns." },
  { icon: "broadcast", title: "Live activations", text: "Experiential production and live events." },
  { icon: "chart", title: "Measurement", text: "Reporting against the objectives you set." },
];

/** Latest three stories on the home page. */
const HOME_STORIES = STORIES.slice(0, 3);

export const metadata = {
  ...pageMetadata(
    "/",
    "Games from Africa. Played everywhere.",
    "Gamr creates original games and selectively partners with African studios to fund, finish, launch and grow distinctive titles.",
  ),
  title: { absolute: "Gamr: Games from Africa. Played everywhere." },
};

export default function HomePage() {
  return (
    <PageShell active="home">
      <HeroCarousel slides={SLIDES} label="Gamr highlights" />

      <section className="border-t border-line bg-black" aria-label="Trusted by industry leaders">
        <div className="mx-auto box-border flex max-w-[1280px] flex-wrap items-center gap-x-12 gap-y-6 px-[clamp(20px,5cqw,80px)] py-10">
          <div className="flex-none">
            <Mono>Trusted by industry leaders</Mono>
          </div>
          <LogoMarquee logos={LOGOS} />
        </div>
      </section>

      <Section>
        <SectionHeading
          eyebrow="One company"
          title="How we work."
          lead="Gamr makes games, publishes them, trains the people who build them, and helps brands take part in gaming."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PARTS.map((p, i) => (
            <div
              key={p.title}
              className={`box-border flex min-h-[300px] flex-col gap-4 bg-surface p-7 ${i === 0 ? "border-2 border-blue" : "border border-line"}`}
            >
              <Icon name={p.icon} size={32} className="block flex-none text-blue-text" />
              <div>
                <Mono tone="blue">{p.tag}</Mono>
              </div>
              <CardTitle size={24}>{p.title}</CardTitle>
              <p className="m-0 max-w-[360px] text-[15px] leading-[1.6] text-muted">{p.text}</p>
              <div className="mt-auto">
                <TextLink href={p.href}>{p.link}</TextLink>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="alt">
        <QuoteBlock
          quote="“To build games that are African made and globally played.”"
          name="Eniola Edun, CEO & Co-founder, Gamr"
          context="At the Lab opening, University of Lagos, March 2025"
        />
      </Section>

      <Section tone="alt">
        <SectionHeading
          eyebrow="Our games"
          title="A growing library."
          lead="Live, in development and on the way, across Roblox, mobile, web and other platforms. Every title carries an honest status."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {GAMES.map((g) => (
            <article key={g.title} className="flex flex-col border border-line bg-surface">
              <ImageBlock src={g.src} alt={g.alt} sizes="(min-width: 761px) 33vw, 100vw" className="border-b border-line md:h-[280px]" />
              <div className="flex flex-1 flex-col gap-4 p-7">
                <Badge tone={g.tone}>{g.status}</Badge>
                <div className="text-[length:clamp(30px,3.2cqw,44px)] leading-[0.92] font-black tracking-[-0.045em] uppercase">
                  {g.title}
                </div>
                <p className="m-0 max-w-[420px] text-[15px] leading-[1.6] text-muted">{g.text}</p>
                <div className="mt-auto flex flex-col gap-3.5">
                  <Mono>{g.meta}</Mono>
                  {g.cta && (
                    <Button href={g.cta.href} size="sm">
                      {g.cta.label}
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-7">
          <TextLink href="/games">See all games →</TextLink>
        </div>
      </Section>

      <Section>
        <div className="flex flex-wrap gap-x-[72px] gap-y-12">
          <div className="flex flex-[1_1_380px] flex-col gap-6">
            <Eyebrow>Publishing</Eyebrow>
            <H2>Built in Africa. Ready for the world.</H2>
            <Body>
              Gamr publishes its own games and selectively partners with African studios, with a support package agreed for each title.
            </Body>
            <ButtonGroup>
              <Button href="/games">Explore Our Games</Button>
              <Button href="/publishing#pitch" variant="ghost">
                Pitch a Game
              </Button>
            </ButtonGroup>
          </div>
          <div className="flex flex-[1.3_1_460px] flex-col gap-7">
            <div className="border-b border-line">
              {LANES.map((l) => (
                <div key={l.title} className="flex flex-wrap gap-x-6 gap-y-2 border-t border-line py-5.5">
                  <div className="flex flex-[1_1_220px] flex-col gap-2">
                    <CardTitle>{l.title}</CardTitle>
                    <div>
                      <Mono tone="blue">{l.tag}</Mono>
                    </div>
                  </div>
                  <div className="flex-[2_1_300px]">
                    <p className="m-0 max-w-[520px] text-[15px] leading-[1.6] text-muted">{l.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {SUPPORT.map((s, i) => (
                <div key={s.title} className="flex flex-col gap-2.5 border border-line bg-surface p-5.5">
                  <Icon name={s.icon} className="block flex-none text-blue-text" />
                  <Mono tone="blue">{String(i + 1).padStart(2, "0")}</Mono>
                  <CardTitle size={20}>{s.title}</CardTitle>
                  <p className="m-0 max-w-[300px] text-[14px] leading-[1.6] text-muted">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="alt">
        <div className="flex flex-wrap items-stretch gap-x-16 gap-y-10">
          <div className="flex-[1_1_420px]">
            <ImageBlock
              src={img.labRoom}
              alt="Photo of guests and learners at the Lab workstations during the launch"
              className="border border-line md:h-[500px]"
              position="center 60%"
            />
          </div>
          <div className="flex flex-[1_1_400px] flex-col justify-center gap-6">
            <Eyebrow>Lab</Eyebrow>
            <H2>Turn players into builders.</H2>
            <Body>Practical skills, mentorship and production sprints that lead to real projects and industry pathways.</Body>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Stat value="1,350+" label="People trained" source={LAB_TRAINED_SOURCE} />
              <Stat value="4" label="Lab partners" source="French Embassy, NSC, HP, Unreal Engine · UNILAG, 2025" />
            </div>
            <ButtonGroup>
              <Button href="/lab#programmes">Explore Programmes</Button>
              <Button href="/lab#partner" variant="ghost">
                Partner With the Lab
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="For Brands · Managed Services"
          title="Help your brand show up, and belong, in gaming."
          lead="A separate route for brands and agencies, backed by a team that makes its own games."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CAPABILITIES.map((c) => (
            <Card key={c.title}>
              <IconBox name={c.icon} />
              <CardTitle>{c.title}</CardTitle>
              <p className="m-0 max-w-[520px] text-[15px] leading-[1.6] text-muted">{c.text}</p>
            </Card>
          ))}
        </div>
        <div className="mt-8">
          <ButtonGroup>
            <Button href="/for-brands#brief">Brief Us</Button>
            <Button href="/for-brands#work" variant="ghost">
              View Case Studies
            </Button>
          </ButtonGroup>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHeading eyebrow="Insights" title="Case studies, articles and game launches." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {HOME_STORIES.map((s) => (
            <StoryCard key={s.slug} story={s} />
          ))}
        </div>
        <div className="mt-7">
          <TextLink href="/insights">All insights →</TextLink>
        </div>
      </Section>

      <section className="border-t border-line bg-black">
        <div className="mx-auto box-border max-w-[1280px] px-[clamp(20px,5cqw,80px)] py-[clamp(56px,7cqw,96px)]">
          <div className="flex flex-wrap gap-4">
            <DoorPanel tone="blue" title="Have a playable game?" cta="Pitch a Game" href="/publishing#pitch" />
            <DoorPanel tone="dark" title="Have a brand brief?" cta="Brief Us" href="/for-brands#brief" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
