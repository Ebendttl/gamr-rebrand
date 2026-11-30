import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ButtonGroup } from "@/components/ButtonGroup";
import { Eyebrow } from "@/components/Eyebrow";
import { HeroLead, HeroTitle } from "@/components/Heading";
import { PageShell } from "@/components/PageShell";
import { TextLink } from "@/components/TextLink";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

const LINKS = [
  { label: "Games →", href: "/games" },
  { label: "Publishing →", href: "/publishing" },
  { label: "Lab →", href: "/lab" },
  { label: "For Brands →", href: "/for-brands" },
  { label: "Insights →", href: "/insights" },
];

export default function NotFound() {
  return (
    <PageShell active="home">
      <section className="bg-black bg-grid">
        <div className="mx-auto box-border flex min-h-[560px] max-w-[1280px] flex-col justify-center gap-7 px-[clamp(20px,5cqw,80px)] py-[72px]">
          <Eyebrow>Error 404</Eyebrow>
          <HeroTitle line1="Page" line2="not found." />
          <HeroLead>The page you’re looking for doesn’t exist or has moved.</HeroLead>
          <ButtonGroup>
            <Button href="/">Go to Home</Button>
            <Button href="/contact" variant="ghost">
              Contact Gamr
            </Button>
          </ButtonGroup>
          <ul className="m-0 flex list-none flex-wrap gap-x-7 gap-y-1 p-0">
            {LINKS.map((l) => (
              <li key={l.href}>
                <TextLink href={l.href}>{l.label}</TextLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
