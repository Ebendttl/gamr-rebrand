import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { HONEYPOT } from "@/lib/enquiry-options";

export const CONTROL =
  "box-border min-h-13 w-full rounded-none border border-line-strong bg-field px-3.5 py-3 font-sans text-[16px] text-white aria-[invalid=true]:border-white";

type FieldProps = { id: string; label: string; basis: string; error?: string; hint?: string; children: ReactNode };

const LABEL = "font-mono text-[12px] font-bold tracking-[0.14em] text-soft uppercase";

/** Label + control + optional hint + inline error. `basis` is the flex basis class that sets the column width. */
export function Field({ id, label, basis, error, hint, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", basis)}>
      <label className={LABEL} htmlFor={id}>
        {label}
      </label>
      {hint && (
        <span id={`${id}-hint`} className="text-[14px] leading-[1.5] text-muted">
          {hint}
        </span>
      )}
      {children}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}

/** Group of checkboxes sharing one name (e.g. platforms), with a legend and one error for the group. */
export function CheckboxGroup({
  id,
  legend,
  name,
  options,
  error,
}: {
  id: string;
  legend: string;
  name: string;
  options: readonly string[];
  error?: string;
}) {
  return (
    <fieldset className="m-0 flex flex-[1_1_100%] flex-col gap-3 border-0 p-0" {...invalid(id, error)}>
      <legend className={cn(LABEL, "mb-3 p-0")}>{legend}</legend>
      <div className="flex flex-wrap gap-x-6 gap-y-1">
        {options.map((o, i) => (
          <label key={o} className="flex min-h-11 items-center gap-3 text-[15px] text-soft" htmlFor={`${id}-${i}`}>
            <input className="h-5.5 w-5.5 [accent-color:#2563EB]" id={`${id}-${i}`} name={name} type="checkbox" value={o} />
            {o}
          </label>
        ))}
      </div>
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </fieldset>
  );
}

/** Single required checkbox with a sentence label (declarations). */
export function Declaration({ id, name, error, children }: { id: string; name: string; error?: string; children: ReactNode }) {
  return (
    <div className="flex flex-[1_1_100%] flex-wrap items-start gap-3">
      <input className="mt-0.5 h-5.5 w-5.5 flex-none [accent-color:#2563EB]" id={id} name={name} type="checkbox" {...invalid(id, error)} />
      <label className="flex-[1_1_200px] text-[15px] leading-[1.5] text-soft" htmlFor={id}>
        {children}
      </label>
      {error && (
        <div className="flex-[1_1_100%]">
          <FieldError id={`${id}-error`}>{error}</FieldError>
        </div>
      )}
    </div>
  );
}

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <span id={id} className="text-[14px] text-white">
      {children}
    </span>
  );
}

/** aria props wiring a control to its error message (and hint, if it has one). */
export function invalid(id: string, error?: string, hint = false) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  return { ...(error ? { "aria-invalid": true } : {}), ...(describedBy ? { "aria-describedby": describedBy } : {}) };
}

export function Consent({ id, error }: { id: string; error?: string }) {
  return (
    <div className="flex flex-[1_1_100%] flex-wrap items-center gap-3">
      <input className="h-5.5 w-5.5 [accent-color:#2563EB]" id={id} name="consent" type="checkbox" required {...invalid(id, error)} />
      <label className="text-[14px] text-soft" htmlFor={id}>
        I agree to the{" "}
        <Link href="/privacy" className="text-white underline underline-offset-2">
          privacy policy
        </Link>
        .
      </label>
      {error && (
        <div className="flex-[1_1_100%]">
          <FieldError id={`${id}-error`}>{error}</FieldError>
        </div>
      )}
    </div>
  );
}

/** Hidden from people and assistive tech; bots that fill every field reveal themselves. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export function Submit({ pending, children }: { pending: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className="min-h-14 cursor-pointer rounded-none border-2 border-blue bg-blue px-9 py-0 font-sans text-[13px] font-bold tracking-[0.14em] text-white uppercase disabled:cursor-wait"
    >
      {pending ? "Sending…" : children}
    </button>
  );
}

/** Polite live region for success and failure messages. */
export function FormStatus({ message, tone }: { message: string; tone: "success" | "error" }) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      tabIndex={-1}
      className={cn(
        "flex-[1_1_100%] border px-4 py-3.5 text-[15px] leading-[1.6]",
        tone === "success" ? "border-blue-text text-white" : "border-white text-white",
      )}
    >
      {message}
    </div>
  );
}
