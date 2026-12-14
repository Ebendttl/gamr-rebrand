/**
 * Lab graduates shown in the alumni library (/lab#talent), in display order.
 * Profiles appear only with each graduate's consent. Tiles show `shortName` and the role; the alt text uses the full `name`.
 * `position` is the object-position for the square crop; portraits are square head-and-shoulders shots
 * (Ifeoluwa's is cropped to drop a stray dot in the corner; Oneshi's has a light switch on the wall filled in).
 * `overlay` is the strength of the dark shade over the grayscale portrait (0–1); raise it for light backgrounds.
 */
export type Graduate = {
  name: string;
  shortName: string;
  role: string;
  src: `/assets/alumni/${string}.jpg`;
  position?: string;
  overlay?: number;
};

export const GRADUATES: Graduate[] = [
  { name: "David Oni", shortName: "David Oni", role: "Roblox developer", src: "/assets/alumni/david-oni.jpg", overlay: 0.25 },
  { name: "Ejim Ruby", shortName: "Ejim Ruby", role: "Game designer", src: "/assets/alumni/ejim-ruby.jpg" },
  { name: "Doni Tamrat", shortName: "Doni Tamrat", role: "3D generalist", src: "/assets/alumni/doni-tamrat.jpg" },
  { name: "Busayo F. Ayodele", shortName: "Busayo Ayodele", role: "Game UI/UX designer", src: "/assets/alumni/busayo-ayodele.jpg" },
  { name: "Uzzi Henry", shortName: "Uzzi Henry", role: "Gameplay scripter", src: "/assets/alumni/uzzi-henry.jpg" },
  { name: "Jimoh Saheed Olawunmi", shortName: "Saheed Jimoh", role: "Level designer", src: "/assets/alumni/saheed-jimoh.jpg" },
  { name: "Peace Oyerinde", shortName: "Peace Oyerinde", role: "XR developer", src: "/assets/alumni/peace-oyerinde.jpg" },
  {
    name: "Ifeoluwa E. Ogunmuyiwa",
    shortName: "Ifeoluwa Ogunmuyiwa",
    role: "Technical artist",
    src: "/assets/alumni/ifeoluwa-ogunmuyiwa-cropped.jpg",
  },
  { name: "Beloved Temitope", shortName: "Beloved Temitope", role: "3D character artist", src: "/assets/alumni/beloved-temitope.jpg" },
  {
    name: "Oneshi Wisdom Noah",
    shortName: "Oneshi Noah",
    role: "Indie game developer",
    src: "/assets/alumni/oneshi-wisdom-noah-retouched.jpg",
    overlay: 0.25,
  },
];

/** Default crop anchor: keep the top of the head in frame. */
export const DEFAULT_POSITION = "center top";

/** Default dark shade over the grayscale portraits. */
export const DEFAULT_OVERLAY = 0.1;
