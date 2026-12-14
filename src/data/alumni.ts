/**
 * Lab graduates shown in the alumni library (/lab#talent), in display order.
 * Profiles appear only with each graduate's consent. Tiles show `shortName` and the role; the alt text uses the full `name`.
 * `position` is the object-position for the square crop; portraits are square head-and-shoulders shots
 * (Ifeoluwa's is cropped from the original to drop a stray dot in the corner).
 */
export type Graduate = {
  name: string;
  shortName: string;
  role: string;
  src: `/assets/alumni/${string}.jpg`;
  position?: string;
};

export const GRADUATES: Graduate[] = [
  { name: "David Oni", shortName: "David Oni", role: "Roblox developer", src: "/assets/alumni/david-oni.jpg" },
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
  { name: "Oneshi Wisdom Noah", shortName: "Oneshi Noah", role: "Indie game developer", src: "/assets/alumni/oneshi-wisdom-noah.jpg" },
];

/** Default crop anchor: keep the top of the head in frame. */
export const DEFAULT_POSITION = "center top";
