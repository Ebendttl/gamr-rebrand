import { renderOgImage } from "@/lib/og";

export const alt = "Publishing · Gamr — Built in Africa. Ready for the world.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Publishing",
    line1: "Built in Africa.",
    line2: "Ready for the world.",
  });
}
