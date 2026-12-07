"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button, buttonClasses } from "@/components/Button";
import { cn } from "@/lib/cn";
import { PITCH_PLATFORMS, PITCH_STEPS, PITCH_SUPPORT, UPLOAD_ACCEPT, UPLOAD_HINT } from "@/lib/enquiry-options";
import { CONTROL, CheckboxGroup, Consent, Declaration, Field, FormStatus, Honeypot, Submit, invalid } from "./fields";
import { loadValidator, useEnquiry } from "./useEnquiry";

const HALF = "flex-[1_1_240px]";
const FULL = "flex-[1_1_100%]";
const TEXTAREA = `${CONTROL} [resize:vertical]`;
const LAST = PITCH_STEPS.length - 1;

const stepOf = (field: string) => PITCH_STEPS.findIndex((s) => (s.fields as readonly string[]).includes(field));

/**
 * "Pitch a game": the 11 materials listed on /publishing, in five steps. Every step is part of one form, so
 * nothing typed is lost when moving back and forth; "Next" checks only the current step.
 */
export function PitchForm() {
  const [step, setStep] = useState(0);
  const headings = useRef<(HTMLHeadingElement | null)[]>([]);
  const {
    state,
    onSubmit,
    showErrors,
    clear,
    prefetch,
    fieldErrors: e,
    pending,
  } = useEnquiry("pitch", {
    // The server (or the final check) found a problem: open the earliest step that has one.
    onErrors: (errors) => {
      const steps = Object.keys(errors)
        .map(stepOf)
        .filter((i) => i >= 0);
      if (steps.length) setStep(Math.min(...steps));
    },
  });

  function show(next: number) {
    setStep(next);
    requestAnimationFrame(() => headings.current[next]?.focus());
  }

  async function next(form: HTMLFormElement) {
    const fields = PITCH_STEPS[step]?.fields as readonly string[];
    const { validateForm } = await loadValidator();
    const all = validateForm("pitch", new FormData(form));
    const errors = Object.fromEntries(Object.entries(all).filter(([k]) => fields.includes(k)));
    if (Object.keys(errors).length) return showErrors(form, "Please check the highlighted fields.", errors);
    clear();
    show(step + 1);
  }

  function handleSubmit(ev: FormEvent<HTMLFormElement>) {
    // Enter on an earlier step means "Next", not "send the whole pitch".
    if (step < LAST) {
      ev.preventDefault();
      void next(ev.currentTarget);
      return;
    }
    void onSubmit(ev);
  }

  if (state.status === "success") {
    return (
      <div className="flex flex-col gap-6">
        <FormStatus tone="success" message="Thanks. Your pitch is on its way to the publishing team; we’ll reply by email." />
        <div>
          <Button href="/publishing" variant="ghost">
            Back to Publishing
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="flex flex-col gap-8"
      method="post"
      action="/api/enquiry"
      onSubmit={handleSubmit}
      onFocus={prefetch}
      encType="multipart/form-data"
      noValidate
    >
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>[data-pitch-fieldset]{display:flex!important}[data-pitch-progress],[data-pitch-next]{display:none!important}[data-pitch-submit]{display:block!important}</style>",
        }}
      />
      <input type="hidden" name="form" value="pitch" />
      <Honeypot />

      <div data-pitch-progress="" className="flex flex-col gap-3">
        <p className="m-0 font-mono text-[12px] font-bold tracking-[0.16em] text-blue-text uppercase">
          {`Step ${step + 1} of ${PITCH_STEPS.length}`}
        </p>
        <ol className="m-0 flex list-none gap-1.5 p-0" aria-label="Pitch steps">
          {PITCH_STEPS.map((s, i) => (
            <li key={s.title} className="flex-1" aria-current={i === step ? "step" : undefined}>
              <span className={cn("block h-1", i <= step ? "bg-blue-text" : "bg-line-strong")} />
              <span className="sr-only">{`${s.title}${i < step ? " (done)" : ""}`}</span>
            </li>
          ))}
        </ol>
      </div>

      {PITCH_STEPS.map((s, i) => (
        <fieldset
          key={s.title}
          data-pitch-fieldset=""
          hidden={i !== step}
          // No CSS reset here, so `flex` would override [hidden]; toggle display explicitly.
          className={cn("m-0 flex-wrap gap-5 border-0 p-0", i === step ? "flex" : "hidden")}
        >
          <legend className="sr-only">{s.title}</legend>
          <h2
            ref={(el) => {
              headings.current[i] = el;
            }}
            tabIndex={-1}
            className="m-0 mb-1 flex-[1_1_100%] text-[length:clamp(24px,2.4cqw,32px)] leading-[1.05] font-extrabold tracking-[-0.03em] text-white uppercase outline-none"
          >
            {s.title}
          </h2>

          {i === 0 && (
            <>
              <Field id="p-studio" label="Studio or team name" basis={HALF} error={e.studio}>
                <input
                  className={CONTROL}
                  id="p-studio"
                  name="studio"
                  type="text"
                  autoComplete="organization"
                  {...invalid("p-studio", e.studio)}
                />
              </Field>
              <Field id="p-location" label="Based in (optional)" basis={HALF} error={e.location}>
                <input
                  className={CONTROL}
                  id="p-location"
                  name="location"
                  type="text"
                  autoComplete="country-name"
                  {...invalid("p-location", e.location)}
                />
              </Field>
              <Field id="p-name" label="Your name" basis={HALF} error={e.name}>
                <input className={CONTROL} id="p-name" name="name" type="text" autoComplete="name" {...invalid("p-name", e.name)} />
              </Field>
              <Field id="p-role" label="Your role (optional)" basis={HALF} error={e.role}>
                <input
                  className={CONTROL}
                  id="p-role"
                  name="role"
                  type="text"
                  autoComplete="organization-title"
                  {...invalid("p-role", e.role)}
                />
              </Field>
              <Field id="p-email" label="Email" basis={HALF} error={e.email}>
                <input className={CONTROL} id="p-email" name="email" type="email" autoComplete="email" {...invalid("p-email", e.email)} />
              </Field>
              <Field id="p-phone" label="Phone (optional)" basis={HALF} error={e.phone}>
                <input className={CONTROL} id="p-phone" name="phone" type="tel" autoComplete="tel" {...invalid("p-phone", e.phone)} />
              </Field>
              <Field id="p-team" label="Team" basis={FULL} error={e.team} hint="Who is on the team and what each person does.">
                <textarea className={TEXTAREA} id="p-team" name="team" rows={4} {...invalid("p-team", e.team, true)} />
              </Field>
            </>
          )}

          {i === 1 && (
            <>
              <Field id="p-game" label="Game title" basis={FULL} error={e.game}>
                <input className={CONTROL} id="p-game" name="game" type="text" {...invalid("p-game", e.game)} />
              </Field>
              <Field
                id="p-hook"
                label="One-sentence hook"
                basis={FULL}
                error={e.hook}
                hint="What makes the game worth playing, in one sentence."
              >
                <input className={CONTROL} id="p-hook" name="hook" type="text" maxLength={200} {...invalid("p-hook", e.hook, true)} />
              </Field>
              <Field id="p-audience" label="Target audience" basis={FULL} error={e.audience}>
                <textarea className={TEXTAREA} id="p-audience" name="audience" rows={3} {...invalid("p-audience", e.audience)} />
              </Field>
              <CheckboxGroup id="p-platforms" legend="Platforms" name="platforms" options={PITCH_PLATFORMS} error={e.platforms} />
            </>
          )}

          {i === 2 && (
            <>
              <Field id="p-deck" label="Pitch deck (upload)" basis={HALF} error={e.deck_file} hint={UPLOAD_HINT}>
                <input
                  className={CONTROL}
                  id="p-deck"
                  name="deck_file"
                  type="file"
                  accept={UPLOAD_ACCEPT}
                  {...invalid("p-deck", e.deck_file, true)}
                />
              </Field>
              <Field
                id="p-deck-url"
                label="Or link to your deck"
                basis={HALF}
                error={e.deck_url}
                hint="A shared link, e.g. from Google Drive."
              >
                <input
                  className={CONTROL}
                  id="p-deck-url"
                  name="deck_url"
                  type="url"
                  inputMode="url"
                  placeholder="https://"
                  {...invalid("p-deck-url", e.deck_url, true)}
                />
              </Field>
              <Field id="p-video" label="Gameplay video link" basis={FULL} error={e.video_url} hint="YouTube, Vimeo or a shared file link.">
                <input
                  className={CONTROL}
                  id="p-video"
                  name="video_url"
                  type="url"
                  inputMode="url"
                  placeholder="https://"
                  {...invalid("p-video", e.video_url, true)}
                />
              </Field>
              <Field id="p-build" label="Private playable build link" basis={FULL} error={e.build_url}>
                <input
                  className={CONTROL}
                  id="p-build"
                  name="build_url"
                  type="url"
                  inputMode="url"
                  placeholder="https://"
                  {...invalid("p-build", e.build_url)}
                />
              </Field>
              <Field
                id="p-access"
                label="Build access (optional)"
                basis={FULL}
                error={e.build_access}
                hint="Password, test account or install notes we need to play it."
              >
                <input className={CONTROL} id="p-access" name="build_access" type="text" {...invalid("p-access", e.build_access, true)} />
              </Field>
            </>
          )}

          {i === 3 && (
            <>
              <Field id="p-roadmap" label="Roadmap, budget and funding request" basis={FULL} error={e.roadmap}>
                <textarea className={TEXTAREA} id="p-roadmap" name="roadmap" rows={5} {...invalid("p-roadmap", e.roadmap)} />
              </Field>
              <CheckboxGroup id="p-support" legend="Support requested from Gamr" name="support" options={PITCH_SUPPORT} error={e.support} />
              <Field id="p-support-notes" label="Anything else about the support you need (optional)" basis={FULL} error={e.support_notes}>
                <textarea
                  className={TEXTAREA}
                  id="p-support-notes"
                  name="support_notes"
                  rows={3}
                  {...invalid("p-support-notes", e.support_notes)}
                />
              </Field>
              <Field
                id="p-traction"
                label="Traction or test data (optional)"
                basis={FULL}
                error={e.traction}
                hint="Players, playtest results, wishlists or anything you’ve measured."
              >
                <textarea className={TEXTAREA} id="p-traction" name="traction" rows={4} {...invalid("p-traction", e.traction, true)} />
              </Field>
            </>
          )}

          {i === 4 && (
            <>
              <Declaration id="p-ip" name="ip_owner" error={e.ip_owner}>
                We own, or have the rights to, the game’s IP, including its code, art, music and other assets.
              </Declaration>
              <Field
                id="p-ip-notes"
                label="IP notes (optional)"
                basis={FULL}
                error={e.ip_notes}
                hint="Licensed assets, co-owners or anything else we should know about ownership."
              >
                <textarea className={TEXTAREA} id="p-ip-notes" name="ip_notes" rows={3} {...invalid("p-ip-notes", e.ip_notes, true)} />
              </Field>
              <Consent id="p-consent" error={e.consent} />
            </>
          )}
        </fieldset>
      ))}

      {state.status === "error" && <FormStatus tone="error" message={state.error} />}

      <div className="flex flex-wrap gap-3 *:flex-[1_1_100%] md:*:flex-[0_1_auto]">
        {step < LAST && (
          <button type="submit" data-pitch-next="" className={cn(buttonClasses("primary"), "cursor-pointer rounded-none font-sans")}>
            Next: {PITCH_STEPS[step + 1]?.title}
          </button>
        )}
        <div data-pitch-submit="" className={step < LAST ? "hidden" : undefined}>
          <Submit pending={pending}>Send Pitch</Submit>
        </div>
        {step > 0 && (
          <button
            type="button"
            onClick={() => {
              clear();
              show(step - 1);
            }}
            className={cn(buttonClasses("ghost"), "cursor-pointer rounded-none font-sans")}
          >
            Back
          </button>
        )}
      </div>
    </form>
  );
}
