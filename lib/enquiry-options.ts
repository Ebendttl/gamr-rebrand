/** Form options shared by the client forms and the server; keep this file free of server-only imports. */
/** Team inboxes are configured with environment variables, never hard-coded or sent to the browser. */
export type RouteKey = "ROUTE_PUBLISHING" | "ROUTE_BRANDS" | "ROUTE_LAB" | "ROUTE_PRESS" | "ROUTE_CAREERS" | "ROUTE_DEFAULT";

export const CONTACT_INTENTS = [
  { value: "pitch", label: "Pitch a game", route: "ROUTE_PUBLISHING" },
  { value: "brief", label: "Send a brand brief", route: "ROUTE_BRANDS" },
  { value: "lab", label: "Learn with the Lab", route: "ROUTE_LAB" },
  { value: "lab-partner", label: "Partner with the Lab", route: "ROUTE_LAB" },
  { value: "hire", label: "Hire talent", route: "ROUTE_LAB" },
  { value: "press", label: "Press enquiry", route: "ROUTE_PRESS" },
  { value: "careers", label: "Careers", route: "ROUTE_CAREERS" },
  { value: "other", label: "Something else", route: "ROUTE_DEFAULT" },
] as const satisfies readonly { value: string; label: string; route: RouteKey }[];

export const BRIEF_TOPICS = [
  { value: "brand-brief", label: "Brand brief", route: "ROUTE_BRANDS" },
  { value: "sponsorship", label: "Sponsorship", route: "ROUTE_BRANDS" },
  { value: "lab-partnership", label: "Lab partnership", route: "ROUTE_LAB" },
  { value: "other", label: "Something else", route: "ROUTE_DEFAULT" },
] as const satisfies readonly { value: string; label: string; route: RouteKey }[];

export const CAPABILITIES = [
  "Strategy and insight",
  "Branded game or Roblox experience",
  "Esports and tournaments",
  "Creators and community",
  "Live activation",
  "Not sure yet",
] as const;

export const BUDGETS = ["Under ₦5m", "₦5m – ₦20m", "₦20m – ₦50m", "Above ₦50m", "Not sure yet"] as const;

/** Pitch form: the platform scope and support package listed on /publishing. */
export const PITCH_PLATFORMS = ["Roblox", "Mobile", "Web", "Other platforms"] as const;
export const PITCH_SUPPORT = [
  "Milestone funding",
  "Product and production",
  "Playtesting and QA",
  "Marketing and community",
  "Store and platform release",
  "Lifecycle",
] as const;

/** Uploads (brief and pitch deck): documents only, 10 MB at most. The server also checks each file's signature. */
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
export const UPLOAD_EXTENSIONS = ["pdf", "ppt", "pptx", "doc", "docx", "key"] as const;
export const UPLOAD_ACCEPT = UPLOAD_EXTENSIONS.map((e) => `.${e}`).join(",");
export const UPLOAD_HINT = "PDF, PowerPoint, Word or Keynote, up to 10 MB.";

/** Returns an error message for a chosen file, or null if its name and size are acceptable. */
export function uploadError(file: { name: string; size: number }): string | null {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!(UPLOAD_EXTENSIONS as readonly string[]).includes(ext)) return "Upload a PDF, PowerPoint, Word or Keynote file.";
  if (file.size > MAX_UPLOAD_BYTES) return "Files must be 10 MB or smaller.";
  return null;
}

/** Name of the hidden honeypot field; real visitors never fill it. */
export const HONEYPOT = "website";
/** Hidden field carrying how long the form was open (ms); anything faster is treated as a bot. */
export const ELAPSED_FIELD = "elapsed_ms";
export const MIN_FILL_MS = 3000;

export type FormName = "contact" | "brief" | "pitch";

/** File input per form (brief upload, pitch deck). */
export const FILE_FIELD: Partial<Record<FormName, string>> = { brief: "brief_file", pitch: "deck_file" };

/** The pitch form's steps, in order, with the fields each one owns (for per-step validation and error routing). */
export const PITCH_STEPS = [
  { title: "Studio and team", fields: ["studio", "name", "role", "email", "phone", "location", "team"] },
  { title: "The game", fields: ["game", "hook", "audience", "platforms"] },
  { title: "Deck, video and build", fields: ["deck_file", "deck_url", "video_url", "build_url", "build_access"] },
  { title: "Plan and support", fields: ["roadmap", "support", "support_notes", "traction"] },
  { title: "Ownership and consent", fields: ["ip_owner", "ip_notes", "consent"] },
] as const;

export type EnquiryResult = { ok: true } | { ok: false; error: string; fieldErrors?: Record<string, string> };
