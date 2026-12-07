/**
 * Legal identity details rendered on /privacy and /terms.
 * Provisional head-office address and general inbox are shown until Eniola/legal confirm
 * the CAC status report address, dedicated data-protection inbox, and retention wording.
 */
export const LEGAL_IDENTITY = {
  entityName: "Gamr Tech Solutions Limited",
  rcNumber: "RC 1818488",
  // TODO: confirm exact CAC-registered address with Eniola/legal (15 vs 15b Sobo Arobiodu Street, Ikeja, Lagos).
  registeredAddress: "15 Sobo Arobiodu Street, GRA, Ikeja, Lagos",
  // TODO: confirm approved data-protection inbox with Eniola/legal (provisional fallback: info@gamr.africa).
  dataProtectionEmail: "info@gamr.africa",
} as const;

// TODO: set to false only after Eniola/legal sign off on registeredAddress, dataProtectionEmail, and retention wording.
const LEGAL_REVIEW_PENDING = true;

export const isTodoValue = (value: string): boolean => value.trim() === "" || /\bTODO\b/i.test(value);

/** True while legal sign-off is pending or any field is blank/TODO, keeping "Draft for legal review" visible. */
export const isLegalDraft: boolean = LEGAL_REVIEW_PENDING || Object.values(LEGAL_IDENTITY).some(isTodoValue);
