import type { ContactTeam } from "./types";

// Mock support-team cards and contact-form subject options for the portal's
// Contact Us page, mirroring the "Contact Us" screen in the prototype.
export const contactTeams: ContactTeam[] = [
  {
    id: "admissions",
    title: "Admissions Team",
    description:
      "For admissions, applications, document submission, payment verification, or enrollment.",
    email: "mnou.admin@mnou.moeedu.org",
    responseTime: "Within 1–2 business days",
  },
  {
    id: "student-affairs",
    title: "Student Affairs",
    description: "For admission and enrollment inquiries, please submit the form or contact us via email.",
    email: "mnouict@mnou.moeedu.org",
  },
];

export const contactSubjects = [
  "Admission Inquiry",
  "Application Support",
  "Payment Verification",
  "Technical Support",
];