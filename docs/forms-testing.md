# End-to-end form delivery testing (Vercel preview)

This guide covers testing the three enquiry forms (`Contact`, `Brief`, and `Pitch`) end-to-end against a Vercel preview deployment with live email delivery via Resend.

## 1. Prerequisites in Vercel and Resend

Before testing on a preview URL:

1. **Verify the sending domain in Resend**
   - In the Resend dashboard, confirm `gamr.africa` (or the domain used by `MAIL_FROM`) is **Verified** (SPF and DKIM records active). Without domain verification, confirmation emails to external submitter addresses will fail.
2. **Set Preview environment variables in Vercel** (`Project → Settings → Environment Variables`, scoped to **Preview**):
   - `RESEND_API_KEY`: active Resend API key.
   - `MAIL_FROM`: verified sender, e.g. `Gamr website <website@gamr.africa>`.
   - `ROUTE_PUBLISHING`: test or team inbox for game pitches.
   - `ROUTE_BRANDS`: test or team inbox for brand briefs and sponsorships.
   - `ROUTE_LAB`: test or team inbox for Lab enquiries, partnerships, and talent hiring.
   - `ROUTE_PRESS`: test or team inbox for press enquiries.
   - `ROUTE_CAREERS`: test or team inbox for careers enquiries.
   - `ROUTE_DEFAULT`: fallback inbox (defaults to `info@gamr.africa`).
3. **Redeploy the preview** after saving or changing any environment variable so the preview Functions pick up the updated values.

> [!NOTE]
> The server drops bot-like submissions silently (honeypot `website` filled in, or JS-timed submission under `3000 ms`). When testing manually in a browser, wait at least 3 seconds after opening the form before submitting. Per-IP rate limits allow 30 requests and 5 sent emails per 10 minutes per server instance.

## 2. Intent routing matrix

Test each intent and confirm the email arrives in the expected routed inbox (with the submitter's email set as `Reply-To`):

| Form | URL | Field selection | Expected env var |
|---|---|---|---|
| Contact | `/contact` | `Pitch a game` (`pitch`) | `ROUTE_PUBLISHING` |
| Contact | `/contact` | `Send a brand brief` (`brief`) | `ROUTE_BRANDS` |
| Contact | `/contact` | `Learn with the Lab` (`lab`) | `ROUTE_LAB` |
| Contact | `/contact` | `Partner with the Lab` (`lab-partner`) | `ROUTE_LAB` |
| Contact | `/contact` | `Hire talent` (`hire`) | `ROUTE_LAB` |
| Contact | `/contact` | `Press enquiry` (`press`) | `ROUTE_PRESS` |
| Contact | `/contact` | `Careers` (`careers`) | `ROUTE_CAREERS` |
| Contact | `/contact` | `Something else` (`other`) | `ROUTE_DEFAULT` |
| Brief | `/for-brands#brief` | `Brand brief` (`brand-brief`) | `ROUTE_BRANDS` |
| Brief | `/for-brands#brief` | `Sponsorship` (`sponsorship`) | `ROUTE_BRANDS` |
| Brief | `/for-brands#brief` | `Lab partnership` (`lab-partnership`) | `ROUTE_LAB` |
| Brief | `/for-brands#brief` | `Something else` (`other`) | `ROUTE_DEFAULT` |
| Pitch | `/publishing/pitch` | *(all pitches)* | `ROUTE_PUBLISHING` |

Also check preselected intent links:
- `/contact?intent=pitch`, `/contact?intent=hire`, `/contact?intent=lab`, `/contact?intent=press`.

## 3. File upload checks (type and size limits)

Accepted document types in `lib/enquiry-options.ts` and `app/api/enquiry/route.ts`:
- Extensions: `.pdf`, `.ppt`, `.pptx`, `.doc`, `.docx`, `.key`
- Content signatures checked server-side: PDF (`%PDF-`), legacy Office OLE2 (`.doc`, `.ppt`), and OOXML/Keynote ZIP (`PK\x03\x04` for `.docx`, `.pptx`, `.key`).
- Configured schema limit: `10 MB` (`MAX_UPLOAD_BYTES`), **subject to Vercel Functions' 4.5 MB request body limit** (noted in `README.md`).

Test these cases on both `/for-brands#brief` (`brief_file`) and `/publishing/pitch` (`deck_file`):

1. **Valid small upload at accepted types**
   - Upload a valid `.pdf` (and optionally `.docx` / `.pptx` / `.key`) under 4.5 MB.
   - Verify the submission succeeds, the team email arrives with the file attached, and the attachment opens cleanly.
2. **At the Vercel Function size limit (~4.4 MB vs >4.5 MB)**
   - Upload a valid PDF around **4.0–4.3 MB** (under Vercel's 4.5 MB body cap) and verify it succeeds and delivers the attachment.
   - Upload a valid PDF between **4.6 MB and 10 MB** (or **>10 MB**):
     - Over 10 MB: caught client-side before sending (`"Files must be 10 MB or smaller."`).
     - Between 4.5 MB and 10 MB on Vercel: rejected by Vercel with HTTP `413`; verify the UI catches `413` and instructs the user to paste a link (Pitch) or send without the file / email `info@gamr.africa` (Brief).
3. **Rejection of a bad file**
   - Upload a `.txt`, `.png`, or `.exe` file -> verify client-side validation rejects it (`"Upload a PDF, PowerPoint, Word or Keynote file."`) and nothing is sent.
   - Rename a plain text file to `fake.pdf` and submit via curl or no-JS POST (bypassing browser MIME/extension-only checks) -> verify the server signature check rejects it with `422` (JSON) or `303` to `/enquiry/error?reason=file_type...`.

## 4. Submitter confirmation email

For a successful submission on each form (`Contact`, `Brief`, `Pitch`):

1. Use an external inbox you control in the `Email` field.
2. Confirm a receipt email arrives from `MAIL_FROM` with `Reply-To: info@gamr.africa` and subject:
   - Contact: `We’ve received your message`
   - Brief: `We’ve received your brief`
   - Pitch: `We’ve received your pitch`
3. Verify the confirmation email **repeats nothing the submitter typed** (prevents abuse as a spam relay).

## 5. No-JavaScript POST fallback check

Verify each form still submits via `POST /api/enquiry` when JavaScript is disabled:

- Run the automated suite against a local dev server or preview URL:
  ```bash
  BASE_URL=https://<your-preview>.vercel.app pnpm form-check
  ```
- Or disable JavaScript in Chrome DevTools (`Cmd/Ctrl+Shift+P` → *Disable JavaScript*) on `/contact`, `/for-brands#brief`, and `/publishing/pitch`, submit, and confirm:
  - The browser sends a `POST` to `/api/enquiry` (never a `GET` with form inputs in the URL).
  - The server responds with `303 See Other` to `/enquiry/sent?form=...` (or `/enquiry/error?...` on invalid input) with no user-entered data in the URL.
