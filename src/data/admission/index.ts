export type {
  Program,
  FaqItem,
  ProcessStep,
  InfoCard,
  ContactTeam,
  FileKey,
  FileDef,
  FileAttachment,
  ApplicationStatus,
  QrPaymentMethod,
  RegistrationData,
  RegSnapshot,
} from "./types";
export {
  REGISTRATION_STEP_LABELS,
  GOOGLE_ONBOARDING_STEP_LABELS,
  GOOGLE_ONBOARDING_STEP_TITLES,
  GOOGLE_ONBOARDING_STEP_COUNT,
  emptyRegistrationData,
} from "./types";

export { OTHER_LOCATION, MM_LOCATIONS, regions, townshipsFor, formatLocation } from "./locations";
export type { LocationFields } from "./locations";

export { personalSchema, guardianSchema, academicSchema, additionalSchema, validateOnboardingStep, validateRegistrationStep } from "./schema";

export const GENDER_OPTIONS = ["Male", "Female", "Other", "Prefer Not to Say"] as const;

export const DISABILITY_TYPE_OPTIONS = [
  "Visual impairment",
  "Hearing impairment",
  "Mental health impairment",
  "Intellectual disability",
  "Brain injury",
  "Autism",
  "Physical disability",
  "Other",
] as const;

export const YES_NO_OPTIONS = ["Yes", "No"] as const;

export { programs } from "./programs";
export { faqData } from "./faq";
export { processSteps } from "./process";
export { infoCards } from "./info-cards";
export { contactTeams, contactSubjects } from "./contact";
export { fileDefs, qrPaymentMethods, rejectRemark } from "./files";
export { portalNavItems, logoutIcon } from "./nav";
export type { PortalNavItem } from "./nav";
export { mockApplicant, admissionCycle, mockProfile, mockProfileFile } from "./mock-applicant";
export type { MockApplicant } from "./mock-applicant";

import type { ApplicationStatus } from "./types";

export const statusBadgeVariant: Record<ApplicationStatus, "green" | "orange" | "red"> = {
  "Pending Approval": "orange",
  Approved: "green",
  Rejected: "red",
};
