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
export { REGISTRATION_STEP_LABELS, GOOGLE_ONBOARDING_STEP_LABELS, emptyRegistrationData } from "./types";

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
