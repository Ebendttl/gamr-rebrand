import { notFound } from "next/navigation";
import { OG_CONTENT_TYPE, OG_SIZE, renderProfileOgImage } from "@/lib/og";
import { GRADUATES, getGraduate } from "@/src/data/alumni";

export const alt = "Gamr Lab alumni profile";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return GRADUATES.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const graduate = getGraduate((await params).slug);
  if (!graduate) notFound();
  return renderProfileOgImage({ name: graduate.name, role: graduate.role, image: graduate.image });
}
