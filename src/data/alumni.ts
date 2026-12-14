/**
 * Lab graduates shown in the alumni library (/lab#talent), in display order.
 * Profiles appear only with each graduate's consent. Names are used for alt text only; tiles show the role.
 * `position` is the object-position for the square crop; portraits are 800×800 head-and-shoulders shots.
 */
export type Graduate = {
  name: string;
  role: string;
  src: `/assets/alumni/${string}.jpg`;
  position?: string;
};

export const GRADUATES: Graduate[] = [
  { name: "David Oni", role: "Roblox developer", src: "/assets/alumni/david-oni.jpg" },
  { name: "Ejim Ruby", role: "Game designer", src: "/assets/alumni/ejim-ruby.jpg" },
  { name: "Doni Tamrat", role: "3D generalist", src: "/assets/alumni/doni-tamrat.jpg" },
  { name: "Busayo F. Ayodele", role: "Game UI/UX designer", src: "/assets/alumni/busayo-ayodele.jpg" },
  { name: "Uzzi Henry", role: "Gameplay scripter", src: "/assets/alumni/uzzi-henry.jpg" },
  { name: "Jimoh Saheed Olawunmi", role: "Level designer", src: "/assets/alumni/saheed-jimoh.jpg" },
  { name: "Peace Oyerinde", role: "XR developer", src: "/assets/alumni/peace-oyerinde.jpg" },
  { name: "Ifeoluwa E. Ogunmuyiwa", role: "Technical artist", src: "/assets/alumni/ifeoluwa-ogunmuyiwa.jpg" },
  { name: "Beloved Temitope", role: "3D character artist", src: "/assets/alumni/beloved-temitope.jpg" },
  { name: "Oneshi Wisdom Noah", role: "Indie game developer", src: "/assets/alumni/oneshi-wisdom-noah.jpg" },
];

/** Default crop anchor: keep the top of the head in frame. */
export const DEFAULT_POSITION = "center top";
