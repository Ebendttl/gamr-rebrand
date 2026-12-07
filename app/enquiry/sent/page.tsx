import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ButtonGroup } from "@/components/ButtonGroup";
import { Container } from "@/components/Container";
import { Eyebrow } from "@/components/Eyebrow";
import { DocTitle, HeroLead } from "@/components/Heading";
import { PageShell } from "@/components/PageShell";
import type { FormName } from "@/lib/enquiry-options";

export const metadata: Metadata = {
  title: "Enquiry received",
  robots: { index: false, follow: false },
};

const COPY: Record<
  FormName,
  { eyebrow: string; message: string; backLabel: string; backHref: string; active: "company" | "brands" | "publishing" }
> = {
  contact: {
    eyebrow: "Company · Contact",
    message: "Thanks. Your message is on its way to the right team; we’ll reply by email.",
    backLabel: "Back to Contact",
    backHref: "/contact",
    active: "company",
  },
  brief: {
    eyebrow: "For Brands · Managed Services",
    message: "Thanks. Your brief is on its way to the right team; we’ll reply by email.",
    backLabel: "Back to For Brands",
    backHref: "/for-brands",
    active: "brands",
  },
  pitch: {
    eyebrow: "Gamr Publishing",
    message: "Thanks. Your pitch is on its way to the publishing team; we’ll reply by email.",
    backLabel: "Back to Publishing",
    backHref: "/publishing",
    active: "publishing",
  },
};

export default async function EnquirySentPage({ searchParams }: { searchParams: Promise<{ form?: string }> }) {
  const { form } = await searchParams;
  const info = form && form in COPY ? COPY[form as FormName] : COPY.contact;

  return (
    <PageShell active={info.active}>
      <section className="bg-black bg-grid">
        <Container className="flex min-h-[460px] flex-col justify-center gap-7 py-[clamp(64px,8cqw,120px)]">
          <Eyebrow>{info.eyebrow}</Eyebrow>
          <DocTitle>Received.</DocTitle>
          <HeroLead>{info.message}</HeroLead>
          <ButtonGroup>
            <Button href={info.backHref}>{info.backLabel}</Button>
            <Button href="/" variant="ghost">
              Back to Home
            </Button>
          </ButtonGroup>
        </Container>
      </section>
    </PageShell>
  );
}
