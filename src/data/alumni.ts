/**
 * Lab graduates: the alumni library on /lab#talent and a profile page each at /lab/alumni/[slug].
 * Profile text is used exactly as supplied and approved by each graduate. Profiles appear only with consent;
 * while `status` starts with "draft" the page is noindexed and left out of the sitemap.
 *
 * - `name` is shown on tiles and as the page heading; `fullName` is used in alt text.
 * - `position` is the object-position for the square crop; `overlay` the strength (0–1) of the dark shade over the
 *   grayscale tile, raised for light backgrounds.
 * - Ifeoluwa's portrait is cropped to drop a stray dot in the corner; Oneshi's has a light switch on the wall filled in.
 */
export type Graduate = {
  slug: string;
  name: string;
  fullName: string;
  role: string;
  headline: string;
  bio: string;
  built: string[];
  skills: string[];
  image: `/assets/alumni/${string}.jpg`;
  status: string;
  position?: string;
  overlay?: number;
};

export const GRADUATES: Graduate[] = [
  {
    slug: "david-oni",
    name: "David Oni",
    fullName: "David Oni",
    role: "Roblox developer",
    headline: "Game developer, gaming creator and digital builder",
    bio: "David builds at the intersection of Roblox development, gaming content and creative technology, turning ideas into playable experiences, tutorials and digital products. He worked with the team behind AfroDrive, an African-inspired Roblox transport game, and runs the YouTube channel Davinciboboke, where he publishes Roblox tutorials, challenges and creator videos.",
    built: [
      "AfroDrive: contributed to Gamr's African-inspired Roblox transport game",
      "Davinciboboke: Roblox and gaming YouTube channel",
      "AfroVault: African-inspired Roblox clothing brand (in development)",
      "Roblox Studio prototypes: NPC systems, survival concepts and gameplay mechanics",
    ],
    skills: ["Roblox Studio", "Gameplay mechanics", "Content creation", "Digital fashion"],
    image: "/assets/alumni/david-oni.jpg",
    status: "draft: awaiting graduate approval",
    overlay: 0.25,
  },
  {
    slug: "ejim-ruby",
    name: "Ejim Ruby",
    fullName: "Ejim Ruby",
    role: "Game designer",
    headline: "Game designer applying behavioural science to play",
    bio: "Ruby is a serial entrepreneur moving into games, bringing research in human psychology, behavioural studies and neuroscience to game design, player engagement and retention. She has developed 20 original game concepts, five of them in unexplored genres, and completed the Build Africa on Roblox programme with Gamr Studios.",
    built: [
      "Build Africa on Roblox: completed programme project with Gamr Studios",
      "20 original game concepts, including 5 in unexplored genres and themes",
    ],
    skills: ["Game design", "Player psychology", "Lua & JavaScript", "UI/UX for interactive media"],
    image: "/assets/alumni/ejim-ruby.jpg",
    status: "draft: awaiting graduate approval",
  },
  {
    slug: "doni-tamrat",
    name: "Doni Tamrat",
    fullName: "Doni Tamrat",
    role: "3D generalist",
    headline: "Award-winning 3D generalist and founder of Korerima Studio",
    bio: "Doni is an Ethiopian 3D generalist who has served more than 100 international and local clients, specialising in high-profile event visualisation and interactive media. He won 1st place at the National INSA Cyber Game Jam 2025 and created Ethioseum, a 3D heritage game nominated for Best Entertainment Game of the Year at Addis Game Week.",
    built: [
      "Ethioseum: 3D heritage game, nominated Best Entertainment Game at Addis Game Week",
      "1st place, National INSA Cyber Game Jam 2025",
      "3D visualisation for the African Climate Summit, the African Union Leaders' Dinner, the Grand Ethiopian Renaissance Dam inauguration and the Tana Forum",
    ],
    skills: ["3D modelling", "Event visualisation", "Environment design", "Character animation"],
    image: "/assets/alumni/doni-tamrat.jpg",
    status: "draft: awaiting graduate approval",
  },
  {
    slug: "busayo-ayodele",
    name: "Busayo Ayodele",
    fullName: "Busayo F. Ayodele",
    role: "Game UI/UX designer",
    headline: "Game UI/UX designer and technical UI artist",
    bio: "Busayo designs game interfaces in Figma and implements them in Unreal Engine and Roblox, using UMG, CommonUI and Blueprints to turn visual concepts into working in-game experiences: HUDs, menus, navigation flows, icons and reusable UI components. Through Volcan Interactive she is building a practice focused on bridging interface design and real-time implementation.",
    built: [
      "UI for Chess Game Creator, Legend of Orisha and Terminal War",
      "UI artist, Dimension 11 Games",
      "Volcan Interactive: game UI/UX practice",
    ],
    skills: ["Figma", "Unreal Engine (UMG, CommonUI)", "Roblox UI", "UEFN"],
    image: "/assets/alumni/busayo-ayodele.jpg",
    status: "draft: awaiting graduate approval",
  },
  {
    slug: "uzzi-henry",
    name: "Uzzi Henry",
    fullName: "Uzzi Henry",
    role: "Gameplay scripter",
    headline: "Interactive developer and frontend engineer",
    bio: "Uzzi is a systems-oriented programmer who builds the interactive layer between players and game engines, combining modern web frameworks with real-time Roblox scripting. He is Lead Software Developer at Kobo, an AI-driven personal finance app, and as a Gamr Lab alumnus he scripted Spirit Runner on Roblox with fellow graduates.",
    built: [
      "Spirit Runner (Roblox): gameplay scripting and movement systems, built with fellow alumni",
      "Kobo: lead software developer on an AI-driven personal finance app",
    ],
    skills: ["Roblox scripting", "Frontend engineering", "Real-time systems", "UI engineering"],
    image: "/assets/alumni/uzzi-henry.jpg",
    status: "draft: awaiting graduate approval",
  },
  {
    slug: "saheed-jimoh",
    name: "Saheed Jimoh",
    fullName: "Jimoh Saheed Olawunmi",
    role: "Level designer",
    headline: "Level designer, environment artist and technical artist",
    bio: "Saheed works between world-building and tool-building as an Environment Artist at Robi Interactive Studios, shaping the spaces players move through and the tools that make building them faster. His practice centres on Roblox tooling, procedural workflows across Roblox and Blender, and the lighting and materials that set an environment's mood. He is a facilitator for the second cohort of Build Africa on Roblox.",
    built: [
      "Spirit Runner (Roblox): published",
      "Environment and technical work on Idan Quest and Ija Orisha with Afrogames",
      "In development: FFB No2, Onna Ave and DTLA (Roblox)",
      "Custom Roblox plugins, Blender add-ons and asset packs",
    ],
    skills: ["Level design", "Environment art", "Roblox tooling", "Blender pipelines"],
    image: "/assets/alumni/saheed-jimoh.jpg",
    status: "draft: awaiting graduate approval",
  },
  {
    slug: "peace-oyerinde",
    name: "Peace Oyerinde",
    fullName: "Peace Oyerinde",
    role: "XR developer",
    headline: "Visual designer, game developer and XR developer",
    bio: "Peace uses design, games and immersive technology to tell African stories and preserve African culture in new, interactive ways. His work spans visual design, 3D animation, game development and extended reality, with a focus on experiences people can explore and share, not just watch. He is a co-founder of NeoGen Motion3D, an extended reality and immersive media studio.",
    built: ["NeoGen Motion3D: co-founder of an XR and immersive media studio", "Build Africa on Roblox: programme participant with Gamr"],
    skills: ["Visual design", "3D animation", "Game development", "Extended reality (XR)"],
    image: "/assets/alumni/peace-oyerinde.jpg",
    status: "draft: awaiting graduate approval",
  },
  {
    slug: "ifeoluwa-ogunmuyiwa",
    name: "Ifeoluwa Ogunmuyiwa",
    fullName: "Ifeoluwa E. Ogunmuyiwa",
    role: "Technical artist",
    headline: "Technical artist, 3D game artist and Roblox developer",
    bio: "Ifeoluwa is Lead Developer at Gamr Studios, where she is leading the studio's first Roblox IP, and Founder and CEO of Kairos Interactive Studios. She also works as a scripter and 3D modeller at Robi Interactive Studios. Her work spans gameplay scripting, game-ready assets, optimisation and technical tooling, and she facilitated the second cohort of Build Africa on Roblox.",
    built: [
      "AfroDrive: Gamr Studios' Roblox transport game",
      "Slap Rivals: launched 4 December 2026",
      "Kairos Interactive Studios: founder and CEO",
      "EcoBlox: facilitator for an environmental STEM programme teaching Roblox development",
    ],
    skills: ["Technical art", "Lua scripting", "3D game art", "Tools and plugins"],
    image: "/assets/alumni/ifeoluwa-ogunmuyiwa-cropped.jpg",
    status: "draft: awaiting graduate approval",
  },
  {
    slug: "beloved-temitope",
    name: "Beloved Temitope",
    fullName: "Beloved Temitope",
    role: "3D character artist",
    headline: "3D character artist and digital fashion designer",
    bio: "Beloved sculpts, retopologises and textures characters from cartoon to semi-realistic styles, and dresses them in garments he patterns and simulates himself in Marvelous Designer. He is now developing real-time shading and VFX skills on the way to technical direction. He teaches character animation in Roblox for Gamr Studios on the Build Africa on Roblox programme.",
    built: [
      "AfroDrive: immersion features, including a boarding sequence assembled at runtime from each passenger's own character",
      "Build Africa on Roblox: character animation instructor",
      "African XR Community: character modelling moderator",
    ],
    skills: ["Character sculpting", "Digital fashion", "Look development", "Real-time assets"],
    image: "/assets/alumni/beloved-temitope.jpg",
    status: "draft: awaiting graduate approval",
  },
  {
    slug: "oneshi-noah",
    name: "Oneshi Noah",
    fullName: "Oneshi Wisdom Noah",
    role: "Indie game developer",
    headline: "Game designer, UI/UX designer and indie developer",
    bio: "Oneshi is an indie game developer and software engineering graduate who turns ideas into playable prototypes, tests them and improves them through iteration. He has built projects in GDevelop 5 and Buildbox, published his own mobile game on Google Play, and completed Gamr's Build Africa on Roblox course with the UK–Nigeria Tech Hub.",
    built: [
      "A published mobile game on Google Play",
      "Game UI for Roblox titles, Nair & Co. (contract)",
      "Build Africa on Roblox: completed 2026",
    ],
    skills: ["Game design", "Game UI/UX", "Pixel art", "Prototyping"],
    image: "/assets/alumni/oneshi-wisdom-noah-retouched.jpg",
    status: "draft: awaiting graduate approval",
    overlay: 0.25,
  },
];

/** Default crop anchor: keep the top of the head in frame. */
export const DEFAULT_POSITION = "center top";

/** Default dark shade over the grayscale portraits. */
export const DEFAULT_OVERLAY = 0.1;

export const graduateHref = (slug: string) => `/lab/alumni/${slug}`;

export const getGraduate = (slug: string) => GRADUATES.find((g) => g.slug === slug);

export const isDraft = (g: Graduate) => g.status.trim().toLowerCase().startsWith("draft");

export const firstName = (g: Graduate) => g.name.split(" ")[0] ?? g.name;

/** The next `count` graduates after this one, wrapping round the list. */
export function otherGraduates(slug: string, count = 3): Graduate[] {
  const i = GRADUATES.findIndex((g) => g.slug === slug);
  return Array.from({ length: count }, (_, k) => GRADUATES[(i + 1 + k) % GRADUATES.length]).filter((g): g is Graduate => !!g);
}
