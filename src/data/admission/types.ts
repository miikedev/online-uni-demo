// ============ ADMISSION PORTAL — SHARED TYPES ============
// These types describe both static content (programs, FAQ, process steps,
// file requirements) and the shape of runtime/mock state used by the portal
// UI (registration data, attached files, application status). No network or
// persistence concerns live here — this is UI-layer typing only.

export interface Program {
  /** Stable identifier, e.g. "bachelor" — used for routing/state keys. */
  id: string;
  name: string;
  openDate: string;
  closeDate: string;
  ctaLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

/** One card in the Home page's "Admission Guidelines / Programs / Support" grid. */
export interface InfoCard {
  title: string;
  description: string;
  ctaLabel: string;
  /** Raw inner <svg> path markup, following the ~/data/academic.ts Faculty.icon convention. */
  icon: string;
  /** Internal route, or undefined if the card only informs (no navigation). */
  href?: string;
}

/** One support-team card on the portal's Contact Us page. */
export interface ContactTeam {
  id: string;
  title: string;
  description: string;
  email: string;
  /** Optional expected reply window, e.g. "Within 1–2 business days". */
  responseTime?: string;
}

/** Keys line up with the upload slots used across the registration wizard,
 * Google onboarding, and profile edit screens. */
export type FileKey = "academic" | "disability" | "cdm" | "payment";

export interface FileDef {
  key: FileKey;
  label: string;
  /** Lower-case extensions without the leading dot, e.g. ["pdf"]. */
  exts: string[];
  /** Value for the native <input accept> attribute. */
  accept: string;
  /** Maximum file size in megabytes. */
  maxMb: number;
  help: string;
}

/** A file the user has attached (mock: object URL only, never uploaded). */
export interface FileAttachment {
  name: string;
  size: number;
  isImage: boolean;
  url: string;
}

export type ApplicationStatus = "Pending Approval" | "Approved" | "Rejected";

export interface QrPaymentMethod {
  id: string;
  title: string;
  description: string;
}

/** Values collected across Steps 1–4 of the registration wizard (and reused
 *  by the Google onboarding wizard + Profile edit form for the shared
 *  personal/guardian/academic field groups). */
export interface RegistrationData {
  // Step 1 · Personal Information
  mmName: string;
  enName: string;
  nationality: string;
  gender: string;
  nrc: string;
  birthday: string;
  telegram: string;
  /** Selected Region/State, or "Other" — see OTHER_LOCATION in ./locations. */
  region: string;
  /** Selected township within `region`, or "Other". */
  township: string;
  /** Typed township, shown when `township` is "Other". */
  townshipOther: string;
  /** Typed location, shown when `region` is "Other". */
  locationOther: string;
  /** Signed-in identity shown in the Profile header — supplied by Google
   *  Sign In rather than typed, so it has no form field. */
  email: string;
  // Step 2 · Guardian Information
  gMmName: string;
  gEnName: string;
  gNrc: string;
  relationship: string;
  // Step 3 · Academic Background
  institutionType: string;
  lastSchool: string;
  lastYear: string;
  previousDegree: string;
  // Step 4 · Additional Information
  disabilityType: string;
  canSelfAnswer: string;
  needsAnswerAssistance: string;
  special: string;
}

export const emptyRegistrationData: RegistrationData = {
  mmName: "",
  enName: "",
  nationality: "",
  gender: "",
  nrc: "",
  birthday: "",
  telegram: "",
  region: "",
  township: "",
  townshipOther: "",
  locationOther: "",
  email: "",
  gMmName: "",
  gEnName: "",
  gNrc: "",
  relationship: "",
  institutionType: "Public",
  lastSchool: "",
  lastYear: "",
  previousDegree: "",
  disabilityType: "",
  canSelfAnswer: "",
  needsAnswerAssistance: "",
  special: "",
};

/** Full wizard state for one program's application — the unit that gets
 * persisted as a draft (unsubmitted) or as the submitted snapshot. */
export interface RegSnapshot {
  data: RegistrationData;
  files: Partial<Record<FileKey, FileAttachment>>;
  disabilityYes: boolean;
  cdmYes: boolean | null;
  step: number;
}

export const REGISTRATION_STEP_LABELS = [
  "Personal",
  "Guardian",
  "Academic",
  "Additional",
  "Payment",
  "Privacy",
  "Review",
] as const;

export const GOOGLE_ONBOARDING_STEP_LABELS = ["Personal", "Guardian", "Academic", "Documents"] as const;

/** Section heading for each onboarding step, in the same order as the labels. */
export const GOOGLE_ONBOARDING_STEP_TITLES = [
  "Step 1 · Personal Information",
  "Step 2 · Guardian Information",
  "Step 3 · Academic Background",
  "Step 4 · Additional Information",
] as const;

export const GOOGLE_ONBOARDING_STEP_COUNT = GOOGLE_ONBOARDING_STEP_LABELS.length;
