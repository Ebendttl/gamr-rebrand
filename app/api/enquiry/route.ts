import { Resend } from "resend";
import {
  BRIEF_TOPICS,
  CONTACT_INTENTS,
  ELAPSED_FIELD,
  FILE_FIELD,
  HONEYPOT,
  MAX_UPLOAD_BYTES,
  MIN_FILL_MS,
  SCHEMAS,
  fieldErrors,
  formToObject,
  pitchMaterialsError,
  routeFor,
  uploadError,
  type EnquiryInput,
  type EnquiryResult,
  type FormName,
} from "@/lib/enquiry";
import { rateLimited } from "@/lib/rate-limit";

const PUBLIC_INBOX = "info@gamr.africa";
/** Whole-request ceiling: one 10 MB file plus the text fields. */
const MAX_REQUEST_BYTES = MAX_UPLOAD_BYTES + 1024 * 1024;

function json(body: EnquiryResult, status = 200) {
  return Response.json(body, { status });
}

function wantsJson(request: Request): boolean {
  return request.headers.get("accept")?.includes("application/json") ?? false;
}

function redirect303(location: string) {
  return new Response(null, { status: 303, headers: { Location: location } });
}

function successUrl(form?: FormName): string {
  return form ? `/enquiry/sent?form=${form}` : "/enquiry/sent";
}

function errorUrl(reason: string, form?: FormName, fields?: string[]): string {
  const params = new URLSearchParams({ reason });
  if (form) params.set("form", form);
  if (fields?.length) params.set("fields", fields.join(","));
  return `/enquiry/error?${params.toString()}`;
}

const invalid = (errors: Record<string, string>) =>
  json({ ok: false, error: "Please check the highlighted fields.", fieldErrors: errors }, 422);

/** Leading bytes of each accepted document type: PDF, legacy Office (OLE2) and OOXML/Keynote (ZIP). */
const SIGNATURES: Record<string, number[][]> = {
  pdf: [[0x25, 0x50, 0x44, 0x46, 0x2d]],
  doc: [[0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]],
  ppt: [[0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]],
  docx: [[0x50, 0x4b, 0x03, 0x04]],
  pptx: [[0x50, 0x4b, 0x03, 0x04]],
  key: [[0x50, 0x4b, 0x03, 0x04]],
};

/** Checks the name, size and actual contents of an upload; returns an error message or null. */
async function checkUpload(file: File): Promise<string | null> {
  const basic = uploadError(file);
  if (basic) return basic;
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  const head = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const matches = (SIGNATURES[ext] ?? []).some((sig) => sig.every((byte, i) => head[i] === byte));
  return matches ? null : "That file doesn’t look like a PDF, PowerPoint, Word or Keynote document.";
}

function inboxFor(input: EnquiryInput): string {
  return process.env[routeFor(input)] || process.env.ROUTE_DEFAULT || PUBLIC_INBOX;
}

const list = (v: string[]) => v.join(", ");

function summary(input: EnquiryInput): { subject: string; lines: [string, string][] } {
  if (input.form === "contact") {
    const intent = CONTACT_INTENTS.find((i) => i.value === input.intent)?.label ?? input.intent;
    return {
      subject: `Website enquiry: ${intent} from ${input.name}`,
      lines: [
        ["I want to", intent],
        ["Name", input.name],
        ["Email", input.email],
        ["Phone", input.phone],
        ["Company", input.company],
        ["Message", input.message],
      ],
    };
  }
  if (input.form === "brief") {
    const topic = BRIEF_TOPICS.find((t) => t.value === input.topic)?.label ?? input.topic;
    return {
      subject: `Website brief: ${topic} from ${input.company}`,
      lines: [
        ["What’s this about", topic],
        ["Company or agency", input.company],
        ["Name", input.name],
        ["Email", input.email],
        ["Phone", input.phone],
        ["Objective", input.objective],
        ["Audience and market", input.audience],
        ["Required capability", input.capability],
        ["Timing", input.timing],
        ["Budget range", input.budget],
        ["How will you measure success", input.success],
      ],
    };
  }
  return {
    subject: `Game pitch: ${input.game} from ${input.studio}`,
    lines: [
      ["Studio or team", input.studio],
      ["Contact name", input.name],
      ["Role", input.role],
      ["Email", input.email],
      ["Phone", input.phone],
      ["Based in", input.location],
      ["Team", input.team],
      ["Game", input.game],
      ["One-sentence hook", input.hook],
      ["Target audience", input.audience],
      ["Platforms", list(input.platforms)],
      ["Pitch deck link", input.deck_url],
      ["Gameplay video", input.video_url],
      ["Playable build", input.build_url],
      ["Build access notes", input.build_access],
      ["Roadmap, budget and funding request", input.roadmap],
      ["Support requested", list(input.support)],
      ["Support notes", input.support_notes],
      ["Traction or test data", input.traction],
      ["IP ownership", "Declared: the studio owns or controls the game’s IP"],
      ["IP notes", input.ip_notes],
      ["Consent", "Agreed to the privacy policy"],
    ],
  };
}

/**
 * Static confirmation for the sender. It deliberately repeats nothing they typed, so the form can’t be used
 * to send arbitrary text to someone else’s address.
 */
function confirmation(input: EnquiryInput): { subject: string; text: string } {
  const what = input.form === "pitch" ? "pitch" : input.form === "brief" ? "brief" : "message";
  return {
    subject: `We’ve received your ${what}`,
    text: [
      "Hello,",
      "",
      `Thanks for contacting Gamr. We’ve received your ${what} and passed it to the right team. We’ll reply by email.`,
      "",
      `If you didn’t send this, you can ignore this email. For anything else, write to ${PUBLIC_INBOX}.`,
      "",
      "Gamr",
      "https://gamr.africa",
    ].join("\n"),
  };
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(request: Request) {
  const asJson = wantsJson(request);
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(`request:${ip}`, 30)) {
    return asJson
      ? json({ ok: false, error: "Too many requests from your connection. Please try again in a few minutes." }, 429)
      : redirect303(errorUrl("rate_limit"));
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_REQUEST_BYTES) {
    return asJson
      ? json({ ok: false, error: "That submission is too large. Files must be 10 MB or smaller." }, 413)
      : redirect303(errorUrl("too_large"));
  }

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return asJson
      ? json({ ok: false, error: "We couldn’t read that submission. Please try again." }, 400)
      : redirect303(errorUrl("bad_request"));
  }

  const formName = data.get("form");
  const validForm = typeof formName === "string" && formName in SCHEMAS ? (formName as FormName) : undefined;

  // Bot signals: honeypot filled in, or JS-timed submission faster than a person can type. Pretend it worked so bots learn nothing.
  const rawElapsed = data.get(ELAPSED_FIELD);
  const hasElapsed = typeof rawElapsed === "string" && rawElapsed.trim() !== "";
  const elapsed = Number(rawElapsed);
  const tooFast = hasElapsed && (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS);
  if (String(data.get(HONEYPOT) ?? "") !== "" || tooFast) {
    return asJson ? json({ ok: true }) : redirect303(successUrl(validForm));
  }

  if (!validForm) {
    return asJson
      ? json({ ok: false, error: "We couldn’t read that submission. Please try again." }, 400)
      : redirect303(errorUrl("bad_request"));
  }
  const form = validForm;
  const fields = formToObject(data);
  const parsed = SCHEMAS[form].safeParse(fields);
  const errors = parsed.success ? {} : fieldErrors(parsed.error);

  const fileField = FILE_FIELD[form];
  const upload = fileField ? data.get(fileField) : null;
  const file = upload instanceof File && upload.size > 0 ? upload : null;
  if (fileField && file) {
    const problem = await checkUpload(file);
    if (problem) errors[fileField] = problem;
  }
  if (form === "pitch") {
    const missing = pitchMaterialsError(Boolean(file), fields.deck_url);
    if (missing) errors.deck_file ??= missing;
  }
  if (!parsed.success || Object.keys(errors).length) {
    if (asJson) return invalid(errors);
    const reason = fileField && errors[fileField] && file ? (file.size > MAX_UPLOAD_BYTES ? "file_size" : "file_type") : "validation";
    return redirect303(errorUrl(reason, form, Object.keys(errors)));
  }
  const input = parsed.data as EnquiryInput;

  if (rateLimited(`send:${ip}`)) {
    return asJson
      ? json({ ok: false, error: "Too many messages from your connection. Please try again in a few minutes." }, 429)
      : redirect303(errorUrl("rate_limit", form));
  }

  const attachments = file ? [{ filename: file.name.slice(0, 120), content: Buffer.from(await file.arrayBuffer()) }] : [];
  const { subject, lines } = summary(input);
  const text = lines.map(([k, v]) => `${k}: ${v || "–"}`).join("\n");
  const html = `<table cellpadding="6">${lines
    .map(([k, v]) => `<tr><th align="left" valign="top">${escapeHtml(k)}</th><td>${escapeHtml(v || "–").replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[enquiry] RESEND_API_KEY not set; would send to ${routeFor(input)}:\n${subject}\n${text}`);
      return asJson ? json({ ok: true }) : redirect303(successUrl(form));
    }
    console.error("[enquiry] RESEND_API_KEY is not configured");
    return asJson
      ? json({ ok: false, error: `Sorry, we couldn’t send your message. Please email ${PUBLIC_INBOX}.` }, 500)
      : redirect303(errorUrl("server", form));
  }

  const resend = new Resend(apiKey);
  const from = process.env.MAIL_FROM || "Gamr website <website@gamr.africa>";
  const { error } = await resend.emails.send({ from, to: inboxFor(input), replyTo: input.email, subject, text, html, attachments });
  if (error) {
    console.error("[enquiry] Resend error", error);
    return asJson
      ? json({ ok: false, error: `Sorry, we couldn’t send your message. Please try again or email ${PUBLIC_INBOX}.` }, 502)
      : redirect303(errorUrl("server", form));
  }

  // Best effort: the enquiry has already reached the team, so a failed confirmation isn’t shown as an error.
  const receipt = confirmation(input);
  const sent = await resend.emails.send({ from, to: input.email, replyTo: PUBLIC_INBOX, ...receipt });
  if (sent.error) console.error("[enquiry] Confirmation email failed", sent.error);

  return asJson ? json({ ok: true }) : redirect303(successUrl(form));
}
