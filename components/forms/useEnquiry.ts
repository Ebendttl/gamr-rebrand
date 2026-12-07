"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ELAPSED_FIELD, FILE_FIELD, type EnquiryResult, type FormName } from "@/lib/enquiry-options";

/** The validator (and zod) load on first use, keeping them out of the page's initial JavaScript. */
export const loadValidator = () => import("./validate");

type State =
  { status: "idle" | "pending" } | { status: "success" } | { status: "error"; error: string; fieldErrors: Record<string, string> };

const CHECK_FIELDS = "Please check the highlighted fields.";

/** Moves focus to the first invalid field, or the form's alert. Call after the errors have rendered. */
function focusFirstError(form: HTMLFormElement) {
  const first = form.querySelector<HTMLElement>("[aria-invalid=true]") ?? form.querySelector<HTMLElement>("[role=alert]");
  // A checkbox group is marked invalid on its fieldset; focus its first box instead.
  (first?.matches("fieldset") ? first.querySelector<HTMLElement>("input") : first)?.focus();
}

/**
 * Validates in the browser (validator loaded on demand), then posts to /api/enquiry. Keeps typed input on any
 * error and resets the form on success. Sends how long the form was open so the server can drop instant (scripted) submissions.
 */
export function useEnquiry(form: FormName, { onErrors }: { onErrors?: (errors: Record<string, string>) => void } = {}) {
  const [state, setState] = useState<State>({ status: "idle" });
  const openedAt = useRef(0);
  const formRef = useRef<HTMLFormElement | null>(null);
  // Bumped whenever a result should take focus; the effect below runs once the result has rendered.
  const [focusTick, setFocusTick] = useState(0);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (!focusTick) return;
    if (state.status === "success") document.querySelector<HTMLElement>("[role=status]")?.focus();
    else if (state.status === "error" && formRef.current) focusFirstError(formRef.current);
    // Only a new result should move focus, not every state change.
  }, [focusTick]);

  /** Fetch the validator as soon as someone starts using the form, so submitting feels instant. */
  const prefetch = () => void loadValidator();

  function fail(el: HTMLFormElement, error: string, fieldErrors: Record<string, string>) {
    formRef.current = el;
    setState({ status: "error", error, fieldErrors });
    onErrors?.(fieldErrors);
    setFocusTick((t) => t + 1);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const data = new FormData(el);

    const { validateForm } = await loadValidator();
    const errors = validateForm(form, data);
    if (Object.keys(errors).length) return fail(el, CHECK_FIELDS, errors);

    data.set(ELAPSED_FIELD, String(Date.now() - openedAt.current));
    setState({ status: "pending" });
    let result: EnquiryResult;
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.status === 413) {
        // The hosting platform can reject large uploads before they reach the form handler.
        const fileField = FILE_FIELD[form];
        result = {
          ok: false,
          error: CHECK_FIELDS,
          fieldErrors: fileField
            ? {
                [fileField]:
                  form === "pitch"
                    ? "That file is too large to send through the form. Paste a link to your deck instead."
                    : "That file is too large to send through the form. Send the brief without it, or email it to info@gamr.africa.",
              }
            : {},
        };
      } else {
        result = (await res.json()) as EnquiryResult;
      }
    } catch {
      result = { ok: false, error: "We couldn’t reach the server. Check your connection and try again." };
    }

    if (result.ok) {
      el.reset();
      setState({ status: "success" });
      setFocusTick((t) => t + 1);
      return;
    }
    fail(el, result.error, result.fieldErrors ?? {});
  }

  const fieldErrors = state.status === "error" ? state.fieldErrors : {};
  const clear = () => setState({ status: "idle" });
  return { state, onSubmit, showErrors: fail, clear, prefetch, fieldErrors, pending: state.status === "pending" };
}
