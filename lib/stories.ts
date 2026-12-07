import { img, type ImageSrc } from "./images";

/**
 * Insights stories. Every fact here is approved copy from the review brief or already on the site;
 * add new facts only once they are approved.
 */
export type StoryKind = "Case study" | "Article" | "Game launch" | "News";

export type StoryBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "rows"; rows: { label: string; value: string }[] }
  | { type: "stats"; stats: { value: string; label: string }[]; note?: string; measured?: { label: string; note: string }[] }
  | { type: "quote"; quote: string; name: string; context: string }
  | { type: "images"; images: { src: ImageSrc; alt: string }[] }
  | { type: "cta"; buttons: { label: string; href: string }[] };

export type Story = {
  slug: string;
  kind: StoryKind;
  title: string;
  /** Shown as the date; stories without an approved date show "Gamr". */
  date: string;
  /** Optional campaign year shown next to the published date on case studies. */
  campaign?: string;
  /** Meta description and social card text. */
  description: string;
  src: ImageSrc;
  alt: string;
  position?: string;
  /** Honesty label shown on the hero image, e.g. "Illustration". */
  imageLabel?: string;
  body: StoryBlock[];
};

const LAB_PARTNERS = ["The French Embassy in Nigeria", "The National Sports Commission", "HP", "Unreal Engine"];
const LAB_FACILITIES = ["Gaming PCs", "VR stations", "Motion capture", "An esports arena"];

export const STORIES: Story[] = [
  {
    slug: "spotify-gamr-music-meets-gaming",
    kind: "Case study",
    title: "Spotify × Gamr: where music meets gaming",
    date: "10 Aug 2026",
    campaign: "2024",
    description:
      "Case study: a music-and-gaming event at Carven to build Spotify’s visibility and affinity among Gen Z and Millennial gamers.",
    src: img.spotifyCase,
    alt: "Spotify logo on a dark background",
    body: [
      {
        type: "rows",
        rows: [
          { label: "Client", value: "Spotify" },
          { label: "Campaign", value: "2024" },
          { label: "Venue", value: "Carven" },
        ],
      },
      { type: "h2", text: "Objective" },
      {
        type: "p",
        text: "Build Spotify’s visibility and affinity among Gen Z and Millennial gamers, and connect music with gaming culture.",
      },
      { type: "h2", text: "What Gamr did" },
      {
        type: "list",
        items: [
          "A music-and-gaming event at Carven",
          "An FC24 creator showdown",
          "Artist and DJ sets",
          "Playlist collection",
          "Influencer and community promotion",
          "Branded touchpoints",
        ],
      },
      { type: "h2", text: "Results" },
      {
        type: "stats",
        stats: [
          { value: "400+", label: "Guests" },
          { value: "1,000+", label: "Playlist entries" },
          { value: "20M+", label: "Combined digital impressions" },
        ],
        note: "Results as published by Gamr (company-reported; not independently verified)",
        measured: [
          {
            label: "400+ Guests",
            note: "Reported in Gamr’s published campaign recap as event attendance; the available record does not specify whether this was based on check-ins, RSVPs or a door count.",
          },
          {
            label: "1,000+ Playlist entries",
            note: "Reported as song submissions captured through the Spotify playlist hub and onsite ‘Powered by Music’ playlist-registration booths.",
          },
          {
            label: "20M+ Combined digital impressions",
            note: "Reported as combined impressions from Spotify and Gamr campaign content distributed across TikTok, Instagram, X and Gamr community channels; platform-level exports and deduplication methodology were not available for review.",
          },
        ],
      },
      {
        type: "cta",
        buttons: [
          { label: "Brief Us", href: "/for-brands#brief" },
          { label: "View Case Studies", href: "/for-brands#work" },
        ],
      },
    ],
  },
  {
    slug: "prime-hydration-nigeria-launch",
    kind: "Case study",
    title: "Launching Prime Hydration to Nigeria’s gamers",
    date: "9 Aug 2026",
    campaign: "2024",
    description: "Case study: Gamr turned Carven into a Prime-branded gaming venue to introduce Prime to Nigeria’s gamers and Gen Z.",
    src: img.caseHero,
    alt: "Photo of gaming chairs and controllers at the Carven gaming lounge",
    body: [
      {
        type: "rows",
        rows: [
          { label: "Client", value: "Prime Hydration" },
          { label: "Campaign", value: "2024" },
          { label: "Venue", value: "Carven" },
        ],
      },
      { type: "h2", text: "Objective" },
      { type: "p", text: "Introduce Prime to Nigeria, position it with gamers and Gen Z, and drive sales activation and social buzz." },
      { type: "h2", text: "What Gamr did" },
      { type: "p", text: "Turned Carven into a Prime-branded gaming venue with:" },
      { type: "list", items: ["Gaming pods", "Hydration booths", "Creators", "Competitions", "Giveaways", "Social content"] },
      { type: "h2", text: "Results" },
      {
        type: "stats",
        stats: [
          { value: "500+", label: "Attendees" },
          { value: "1M+", label: "Impressions" },
          { value: "22%", label: "Average engagement" },
          { value: "1,200+", label: "Bottles distributed" },
        ],
        note: "Results as published by Gamr (company-reported; not independently verified)",
        measured: [
          {
            label: "500+ Attendees",
            note: "Reported in Gamr’s published post-event recap as live attendance; the underlying check-in or door-count method was not specified.",
          },
          {
            label: "1M+ Impressions",
            note: "Reported as impressions generated through digital marketing and creator-led campaign content; channel-level analytics and the reporting period were not available for review.",
          },
          {
            label: "22% Average engagement",
            note: "Reported as average engagement across branded campaign posts; the included post set, denominator and calculation formula were not specified.",
          },
          {
            label: "1,200+ Bottles distributed",
            note: "Reported in the event recap as bottles distributed during the activation; an underlying stock-distribution reconciliation was not available for review.",
          },
        ],
      },
      { type: "p", text: "The launch became a local trend on X." },
      {
        type: "cta",
        buttons: [
          { label: "Brief Us", href: "/for-brands#brief" },
          { label: "View Case Studies", href: "/for-brands#work" },
        ],
      },
    ],
  },
  {
    slug: "my-city-life-new-york-live",
    kind: "Game launch",
    title: "My City Life: New York is live on web",
    date: "Oct 2026",
    description:
      "My City Life: New York, a free browser life sim in a low-poly New York City, is live. A Gamr Original; play at mycitylife.gg.",
    src: img.mcl1,
    alt: "My City Life screenshot: a player outside their room near 74th St in Jackson Heights",
    body: [
      {
        type: "p",
        text: "A free browser life sim in a low-poly New York City: hustle, commute, make rent and vote alongside real players.",
      },
      {
        type: "rows",
        rows: [
          { label: "Platform", value: "Web browser" },
          { label: "Label", value: "A Gamr Original" },
          { label: "Launched", value: "October 2026" },
          { label: "Age rating", value: "16+" },
          { label: "Play", value: "mycitylife.gg" },
        ],
      },
      {
        type: "images",
        images: [
          { src: img.mcl2, alt: "My City Life screenshot: the in-game phone with apps for rent, transit and more" },
          { src: img.mcl3, alt: "My City Life screenshot: the in-game transit map of New York" },
        ],
      },
      { type: "cta", buttons: [{ label: "Play in Browser", href: "https://mycitylife.gg/" }] },
    ],
  },
  {
    slug: "lab-opens-university-of-lagos",
    kind: "News",
    title: "The Lab opens at the University of Lagos",
    date: "Mar 2025",
    description:
      "The Lab formally opened on 20 March 2025 at the UNILAG Guest Houses, Akoka, Lagos, to train game developers, designers and esports entrepreneurs.",
    src: img.teamLaunch,
    alt: "Photo of the Gamr team at the Lab launch, University of Lagos",
    position: "center 35%",
    body: [
      { type: "p", text: "The Lab formally opened on 20 March 2025 at the UNILAG Guest Houses, Akoka, Lagos." },
      { type: "h2", text: "Inside the Lab" },
      { type: "list", items: LAB_FACILITIES },
      { type: "h2", text: "Who it trains" },
      { type: "p", text: "Game developers, designers and esports entrepreneurs." },
      { type: "h2", text: "Built with" },
      { type: "list", items: LAB_PARTNERS },
      {
        type: "quote",
        quote: "“To build games that are African made and globally played.”",
        name: "Eniola Edun, CEO & Co-founder, Gamr",
        context: "At the Lab opening, University of Lagos, March 2025",
      },
      {
        type: "cta",
        buttons: [
          { label: "Explore Programmes", href: "/lab#programmes" },
          { label: "Partner With the Lab", href: "/lab#partner" },
        ],
      },
    ],
  },
  {
    slug: "inside-the-lab",
    kind: "Article",
    title: "Inside the Lab: from players to builders",
    date: "Gamr",
    description: "Inside the Lab at the University of Lagos: the space, the programmes and the partners behind it.",
    src: img.labRoom,
    alt: "Photo of guests and learners at the Lab workstations during the launch",
    position: "center 60%",
    body: [
      { type: "p", text: "The Lab trains game developers, designers and esports entrepreneurs." },
      {
        type: "rows",
        rows: [
          { label: "Opened", value: "20 March 2025" },
          { label: "Where", value: "UNILAG Guest Houses, Akoka, Lagos" },
        ],
      },
      { type: "h2", text: "The space" },
      { type: "list", items: LAB_FACILITIES },
      { type: "h2", text: "Programmes" },
      { type: "list", items: ["The Lab waitlist", "Game Development Pathways", "Build Africa on Roblox"] },
      { type: "h2", text: "Built with" },
      { type: "list", items: LAB_PARTNERS },
      {
        type: "quote",
        quote: "“To build games that are African made and globally played.”",
        name: "Eniola Edun, CEO & Co-founder, Gamr",
        context: "At the Lab opening, University of Lagos, March 2025",
      },
      {
        type: "cta",
        buttons: [
          { label: "Explore Programmes", href: "/lab#programmes" },
          { label: "Partner With the Lab", href: "/lab#partner" },
        ],
      },
    ],
  },
  {
    slug: "afrodrive-roblox",
    kind: "Game launch",
    title: "AfroDrive: build a transport empire on Roblox",
    date: "Gamr",
    description:
      "AfroDrive: start as a local bus driver and build a transport empire across vibrant African-inspired cities. A Gamr Original on Roblox.",
    src: img.afro,
    alt: "AfroDrive illustration: a yellow bus on an African city street",
    imageLabel: "Illustration",
    body: [
      {
        type: "p",
        text: "Start as a local bus driver and build a transport empire across vibrant African-inspired cities.",
      },
      {
        type: "rows",
        rows: [
          { label: "Platform", value: "Roblox" },
          { label: "Label", value: "A Gamr Original" },
          { label: "Developer", value: "Gamr Studios" },
        ],
      },
      { type: "cta", buttons: [{ label: "Play on Roblox", href: "https://www.roblox.com/games/122444818290399" }] },
    ],
  },
];

export const FEATURED_SLUG = "lab-opens-university-of-lagos";

export const storyHref = (slug: string) => `/insights/${slug}`;

/** Format a story's published date for cards and article headers (stories without a date keep "Gamr"). */
export const storyDateLabel = (story: Pick<Story, "date">) => (story.date === "Gamr" ? "Gamr" : `Published ${story.date}`);

export function getStory(slug: string): Story | undefined {
  return STORIES.find((s) => s.slug === slug);
}

/** Two other stories: same type first, then the most recent of the rest. */
export function relatedStories(slug: string, count = 2): Story[] {
  const current = getStory(slug);
  const others = STORIES.filter((s) => s.slug !== slug);
  const sameKind = others.filter((s) => s.kind === current?.kind);
  return [...sameKind, ...others.filter((s) => s.kind !== current?.kind)].slice(0, count);
}

/** Filter keys used by /insights?type=… (e.g. For Brands links to ?type=case-studies). */
export const STORY_FILTERS: { label: string; key: string; kind?: StoryKind }[] = [
  { label: "All", key: "all" },
  { label: "Case studies", key: "case-studies", kind: "Case study" },
  { label: "Articles", key: "articles", kind: "Article" },
  { label: "Game launches", key: "game-launches", kind: "Game launch" },
  { label: "News", key: "news", kind: "News" },
];
