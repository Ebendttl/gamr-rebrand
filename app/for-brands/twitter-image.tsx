import { renderOgImage } from "@/lib/og";

export const alt = "For Brands · Gamr — Help your brand show up, and belong, in gaming.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "For Brands",
    line1: "Help your brand show up,",
    line2: "and belong, in gaming.",
    fontSize: 66,
  });
}
