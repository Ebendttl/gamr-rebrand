import { renderOgImage } from "@/lib/og";

export const alt = "Games · Gamr — Worlds built here. Played everywhere.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Games",
    line1: "Worlds built here.",
    line2: "Played everywhere.",
  });
}
