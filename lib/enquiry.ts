import * as z from "zod/mini";
import {
  BRIEF_TOPICS,
  BUDGETS,
  CAPABILITIES,
  CONTACT_INTENTS,
  PITCH_PLATFORMS,
  PITCH_SUPPORT,
  type FormName,
  type RouteKey,
} from "./enquiry-options";

/**
 * Form schemas, shared by the browser (instant inline errors) and the route handler (the real check).
 * Written with zod/mini so the client bundle stays small.
 */
export * from "./enquiry-options";

/** Absent form fields arrive as undefined; treat them as empty strings so the friendly messages apply. */
const asString = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const text = (max: number) => z.pipe(z.transform(asString), z.string().check(z.maxLength(max, `Keep this under ${max} characters.`)));
const required = (max: number, message: string) =>
  z.pipe(z.transform(asString), z.string().check(z.minLength(1, message), z.maxLength(max, `Keep this under ${max} characters.`)));
const email = z.pipe(z.transform(asString), z.email("Enter a valid email address."));
const phone = z.pipe(
  z.transform(asString),
  z.string().check(z.maxLength(40, "Enter a valid phone number."), z.regex(/^[+()\d\s-]*$/, "Enter a valid phone number.")),
);
const link = (message: string) => z.url({ protocol: /^https?$/, hostname: z.regexes.domain, error: message });
const requiredUrl = (message: string) => z.pipe(z.transform(asString), z.pipe(z.string().check(z.maxLength(2000, message)), link(message)));
const optionalUrl = (message: string) =>
  z.pipe(z.transform(asString), z.union([z.literal(""), z.pipe(z.string().check(z.maxLength(2000, message)), link(message))]));
const oneOf = <T extends readonly [string, ...string[]]>(values: T, message: string) => z.enum(values, message);
const values = <T extends readonly { value: string }[]>(options: T) => options.map((o) => o.value) as [string, ...string[]];
const consent = z.literal("on", "Please agree to the privacy policy.");
const many = <T extends readonly [string, ...string[]]>(options: T, message: string) =>
  z.pipe(
    z.transform((v: unknown) => (Array.isArray(v) ? v : typeof v === "string" && v ? [v] : [])),
    z.array(z.enum(options)).check(z.minLength(1, message)),
  );

export const contactSchema = z.object({
  form: z.literal("contact"),
  intent: oneOf(values(CONTACT_INTENTS), "Choose what this is about."),
  name: required(120, "Enter your name."),
  email,
  phone,
  company: text(160),
  message: required(5000, "Enter a message."),
  consent,
});

export const briefSchema = z.object({
  form: z.literal("brief"),
  topic: oneOf(values(BRIEF_TOPICS), "Choose what this is about."),
  company: required(160, "Enter your company or agency."),
  name: required(120, "Enter your name."),
  email,
  phone,
  objective: required(5000, "Tell us the objective."),
  audience: text(500),
  capability: oneOf(CAPABILITIES, "Choose a capability."),
  timing: text(200),
  budget: oneOf(BUDGETS, "Choose a budget range."),
  success: text(1000),
  consent,
});

export const pitchSchema = z.object({
  form: z.literal("pitch"),
  // Studio and team
  studio: required(160, "Enter your studio or team name."),
  name: required(120, "Enter your name."),
  role: text(120),
  email,
  phone,
  location: text(160),
  team: required(3000, "Tell us who is on the team."),
  // The game
  game: required(160, "Enter the game’s title."),
  hook: required(200, "Describe the game in one sentence."),
  audience: required(1000, "Describe the target audience."),
  platforms: many(PITCH_PLATFORMS, "Choose at least one platform."),
  // Materials (the deck is a file or a link; checked in pitchMaterialsError)
  deck_url: optionalUrl("Enter a full link starting with https://"),
  video_url: requiredUrl("Enter a link to a gameplay video, starting with https://"),
  build_url: requiredUrl("Enter a link to a private playable build, starting with https://"),
  build_access: text(500),
  // Plan and support
  roadmap: required(5000, "Share the roadmap, budget and funding request."),
  support: many(PITCH_SUPPORT, "Choose at least one kind of support."),
  support_notes: text(2000),
  traction: text(3000),
  // Declarations
  ip_owner: z.literal("on", "Confirm that you own or control the game’s IP."),
  ip_notes: text(2000),
  consent,
});

export type ContactInput = z.infer<typeof contactSchema>;
export type BriefInput = z.infer<typeof briefSchema>;
export type PitchInput = z.infer<typeof pitchSchema>;
export type EnquiryInput = ContactInput | BriefInput | PitchInput;

export const SCHEMAS = { contact: contactSchema, brief: briefSchema, pitch: pitchSchema } as const satisfies Record<FormName, unknown>;

/** Fields that can hold several values (checkbox groups). */
const MULTI = new Set(["platforms", "support"]);

/** FormData → plain object for the schemas; files are left out and checked separately. */
export function formToObject(data: FormData): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const key of new Set(data.keys())) {
    const all = data.getAll(key).filter((v): v is string => typeof v === "string");
    if (MULTI.has(key)) out[key] = all;
    else if (all.length) out[key] = all[0];
  }
  return out;
}

/** First message per field from a failed parse. */
export function fieldErrors(error: z.core.$ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}

/** The pitch deck must be supplied as a file or a link. */
export function pitchMaterialsError(hasFile: boolean, deckUrl: unknown): string | null {
  return hasFile || (typeof deckUrl === "string" && deckUrl.trim() !== "") ? null : "Upload your pitch deck or paste a link to it.";
}

export function routeFor(input: EnquiryInput): RouteKey {
  if (input.form === "pitch") return "ROUTE_PUBLISHING";
  const options: readonly { value: string; route: RouteKey }[] = input.form === "contact" ? CONTACT_INTENTS : BRIEF_TOPICS;
  const key = input.form === "contact" ? input.intent : input.topic;
  return options.find((o) => o.value === key)?.route ?? "ROUTE_DEFAULT";
}
