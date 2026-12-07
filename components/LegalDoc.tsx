import type { ReactNode } from "react";
import { LEGAL_IDENTITY, isLegalDraft, isTodoValue } from "@/src/config/legal";
import { DocTitle } from "./Heading";
import { Mono } from "./Mono";
import { PageShell } from "./PageShell";

/** Document page (privacy, terms): H1, last-updated date and a readable 720 px column. */
export function LegalDoc({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <PageShell active="company">
      <article>
        <header className="bg-black bg-grid">
          <div className="mx-auto box-border flex max-w-[720px] flex-col gap-6 px-[clamp(20px,5cqw,80px)] pt-10 pb-12 md:box-content md:pt-[72px]">
            {isLegalDraft && (
              <p className="m-0 self-start border-2 border-white px-3 py-2 font-mono text-[12px] font-bold tracking-[0.16em] text-white uppercase">
                Draft for legal review
              </p>
            )}
            <DocTitle>{title}</DocTitle>
            <Mono size={12}>Last updated {updated}</Mono>
          </div>
        </header>
        <div className="border-t border-line">
          <div className="mx-auto box-border flex max-w-[720px] flex-col gap-10 px-[clamp(20px,5cqw,80px)] py-[clamp(48px,6cqw,88px)] md:box-content">
            {children}
          </div>
        </div>
      </article>
    </PageShell>
  );
}

/** One numbered section of a legal document. */
export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 text-[16px] leading-[1.7] text-soft [&_a]:text-white [&_a]:underline [&_a]:underline-offset-2 [&_li]:pl-1 [&_p]:m-0 [&_strong]:text-white [&_ul]:m-0 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5">
      <h2 className="m-0 text-[22px] leading-[1.15] font-extrabold tracking-[-0.01em] text-white uppercase">{title}</h2>
      {children}
    </section>
  );
}

/** Shared legal entity identity block sourced from src/config/legal.ts. */
export function LegalIdentityDetails() {
  const emailIsTodo = isTodoValue(LEGAL_IDENTITY.dataProtectionEmail);
  return (
    <dl className="m-0 border-b border-line">
      {[
        { label: "Registered entity", value: LEGAL_IDENTITY.entityName },
        { label: "RC number", value: LEGAL_IDENTITY.rcNumber },
        { label: "Registered address", value: LEGAL_IDENTITY.registeredAddress },
        {
          label: "Data-protection contact",
          value: emailIsTodo ? (
            LEGAL_IDENTITY.dataProtectionEmail
          ) : (
            <a href={`mailto:${LEGAL_IDENTITY.dataProtectionEmail}`}>{LEGAL_IDENTITY.dataProtectionEmail}</a>
          ),
        },
      ].map((row) => (
        <div key={row.label} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-t border-line py-3">
          <dt className="flex-[0_0_200px] font-mono text-[11px] font-bold tracking-[0.14em] text-muted uppercase">{row.label}</dt>
          <dd className="m-0 flex-[1_1_240px] text-[15px] text-white">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
