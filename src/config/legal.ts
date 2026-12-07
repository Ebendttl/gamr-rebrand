/**
 * Legal identity details rendered on /privacy and /terms.
 * While any value contains "TODO" (or is empty), both pages automatically show the
 * "Draft for legal review" label. Replace all four values with confirmed details to clear it.
 */
export const LEGAL_IDENTITY = {
  entityName: "Gamr Tech Solutions Limited",
  rcNumber: "RC 1818488",
  // TODO: verify exact CAC-registered address with Eniola/legal against current CAC status report
  // (records conflict between 15 Sobo Arobiodu Street, GRA, Ikeja, Lagos and 15b Sobo Arobiodu Street, Ikeja, Lagos).
  registeredAddress: "[TODO: registered address — confirm with Eniola/legal against CAC status report]",
  // TODO: confirm approved data-protection contact inbox with Eniola/legal (info@gamr.africa / hello@gamr.africa recorded; do not assume privacy@ or legal@).
  dataProtectionEmail: "[TODO: data-protection contact email — confirm with Eniola/legal]",
} as const;

export const isTodoValue = (value: string): boolean => value.trim() === "" || /\bTODO\b/i.test(value);

/** True while any legal identity field is still a TODO or blank, so the draft label cannot be removed by mistake. */
export const isLegalDraft: boolean = Object.values(LEGAL_IDENTITY).some(isTodoValue);
