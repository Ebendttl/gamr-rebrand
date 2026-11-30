import { FILE_FIELD, SCHEMAS, fieldErrors, formToObject, pitchMaterialsError, uploadError, type FormName } from "@/lib/enquiry";

/**
 * Same checks the server runs (minus the file-contents check), for instant inline errors. Loaded on demand,
 * so zod stays out of the initial page JavaScript.
 */
export function validateForm(form: FormName, data: FormData): Record<string, string> {
  const fields = formToObject(data);
  const parsed = SCHEMAS[form].safeParse(fields);
  const errors = parsed.success ? {} : fieldErrors(parsed.error);
  const fileField = FILE_FIELD[form];
  const upload = fileField ? data.get(fileField) : null;
  const file = upload instanceof File && upload.size > 0 ? upload : null;
  if (fileField && file) {
    const problem = uploadError(file);
    if (problem) errors[fileField] = problem;
  }
  if (form === "pitch") {
    const missing = pitchMaterialsError(Boolean(file), fields.deck_url);
    if (missing) errors.deck_file ??= missing;
  }
  return errors;
}
