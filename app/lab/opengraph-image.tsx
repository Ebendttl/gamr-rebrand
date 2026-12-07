import { renderOgImage } from "@/lib/og";

export const alt = "Lab · Gamr — Turn players into builders.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Lab",
    line1: "Turn players",
    line2: "into builders.",
  });
}
