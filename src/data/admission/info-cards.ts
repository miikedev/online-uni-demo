import type { InfoCard } from "./types";

export const infoCards: InfoCard[] = [
  {
    title: "Admission Guidelines",
    description:
      "Review eligibility requirements, required documents, and important dates before you begin your application.",
    ctaLabel: "Read Guidelines",
    icon: '<path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>',
  },
  {
    title: "Academic Programs",
    description: "Browse undergraduate and graduate programs across faculties and find the right fit for your goals.",
    ctaLabel: "View Programs",
    icon: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
    href: "/portal/applications",
  },
  {
    title: "Student Support",
    description:
      "Get help with your application from our admission counselors and ICT support team, every step of the way.",
    ctaLabel: "Contact Support",
    icon: '<path d="M4 21v-1a7 7 0 0114 0v1"/><path d="M19 8h3M20.5 6.5v3"/><circle cx="12" cy="8" r="4"/>',
    href: "/portal/contact",
  },
];
