import { renderOgImage } from "@/lib/og";

export const alt = "Company · Gamr — An African games company.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Company",
    line1: "An African",
    line2: "games company.",
  });
}
