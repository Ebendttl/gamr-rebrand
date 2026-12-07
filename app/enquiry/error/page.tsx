import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ButtonGroup } from "@/components/ButtonGroup";
import { Container } from "@/components/Container";
import { Eyebrow } from "@/components/Eyebrow";
import { DocTitle, HeroLead } from "@/components/Heading";
import { PageShell } from "@/components/PageShell";
import type { FormName } from "@/lib/enquiry-options";

export const metadata: Metadata = {
  title: "Check your submission",
  robots: { index: false, follow: false },
};

const FORM_BACK: Record<FormName, { eyebrow: string; backLabel: string; backHref: string; active: "company" | "brands" | "publishing" }> = {
  contact: { eyebrow: "Company · Contact", backLabel: "Back to Contact", backHref: "/contact", active: "company" },
  brief: { eyebrow: "For Brands · Managed Services", backLabel: "Back to Brief form", backHref: "/for-brands#brief", active: "brands" },
  pitch: { eyebrow: "Gamr Publishing", backLabel: "Back to Pitch form", backHref: "/publishing/pitch", active: "publishing" },
};

const REASONS: Record<string, string> = {
  validation: "Please check the required fields below and try again.",
  file_type: "Upload a PDF, PowerPoint, Word or Keynote file.",
  file_size: "Files must be 10 MB or smaller.",
  too_large: "That submission is too large. Files must be 10 MB or smaller.",
  rate_limit: "Too many requests from your connection. Please try again in a few minutes.",
  bad_request: "We couldn’t read that submission. Please try again.",
  server: "Sorry, we couldn’t send your message. Please try again or email info@gamr.africa.",
};

const FIELD_LABELS: Record<string, string> = {
  intent: "What this is about",
  topic: "What this is about",
  studio: "Studio or team name",
  company: "Company or agency",
  name: "Your name",
  role: "Your role",
  email: "Email",
  phone: "Phone",
  location: "Based in",
  team: "Team",
  message: "Message",
  objective: "Objective",
  audience: "Audience",
  capability: "Required capability",
  timing: "Timing",
  budget: "Budget range",
  brief_file: "Existing brief (upload)",
  success: "How you will measure success",
  game: "Game title",
  hook: "One-sentence hook",
  platforms: "Platforms",
  deck_file: "Pitch deck (upload or link)",
  deck_url: "Pitch deck link",
  video_url: "Gameplay video link",
  build_url: "Private playable build link",
  build_access: "Build access",
  roadmap: "Roadmap, budget and funding request",
  support: "Support requested from Gamr",
  support_notes: "Support notes",
  traction: "Traction or test data",
  ip_owner: "IP ownership declaration",
  ip_notes: "IP notes",
  consent: "Privacy policy agreement",
};

export default async function EnquiryErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ form?: string; reason?: string; fields?: string }>;
}) {
  const { form, reason, fields } = await searchParams;
  const info = form && form in FORM_BACK ? FORM_BACK[form as FormName] : FORM_BACK.contact;
  const message = (reason && REASONS[reason]) || REASONS.bad_request;
  const fieldLabels = (fields ?? "")
    .split(",")
    .map((k) => FIELD_LABELS[k])
    .filter((v): v is string => Boolean(v));

  return (
    <PageShell active={info.active}>
      <section className="bg-black bg-grid">
        <Container className="flex min-h-[460px] flex-col justify-center gap-7 py-[clamp(64px,8cqw,120px)]">
          <Eyebrow>{info.eyebrow}</Eyebrow>
          <DocTitle>Check your submission.</DocTitle>
          <HeroLead>{message}</HeroLead>
          {fieldLabels.length > 0 && (
            <ul className="m-0 max-w-[560px] list-none border-b border-line p-0">
              {fieldLabels.map((label) => (
                <li key={label} className="flex items-baseline gap-4 border-t border-line py-3 text-[16px] text-white">
                  <span aria-hidden="true" className="h-[7px] w-[7px] flex-none -translate-y-0.5 bg-blue-text" />
                  {label}
                </li>
              ))}
            </ul>
          )}
          <ButtonGroup>
            <Button href={info.backHref}>{info.backLabel}</Button>
            <Button href="mailto:info@gamr.africa" variant="ghost">
              Email info@gamr.africa
            </Button>
          </ButtonGroup>
        </Container>
      </section>
    </PageShell>
  );
}
