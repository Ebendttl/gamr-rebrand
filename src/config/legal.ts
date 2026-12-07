/**
 * Legal identity details rendered on /privacy and /terms.
 * While any value contains "TODO" (or is empty), both pages automatically show the
 * "Draft for legal review" label. Replace all four values with confirmed details to clear it.
 */
export const LEGAL_IDENTITY = {
  entityName: "[TODO: registered entity name]",
  rcNumber: "[TODO: RC number]",
  registeredAddress: "[TODO: registered address]",
  dataProtectionEmail: "[TODO: data-protection contact email]",
} as const;

export const isTodoValue = (value: string): boolean => value.trim() === "" || /\bTODO\b/i.test(value);

/** True while any legal identity field is still a TODO or blank, so the draft label cannot be removed by mistake. */
export const isLegalDraft: boolean = Object.values(LEGAL_IDENTITY).some(isTodoValue);
