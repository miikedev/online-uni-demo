import type { Program } from "./types";

// Mock program list — mirrors the "MNOU Student Admission System" program
// picker. A student may only hold one submitted application at a time
// across these programs (enforced in the portal store, not here).
export const programs: Program[] = [
  {
    id: "bachelor",
    name: "MNOU Bachelor's Degree",
    openDate: "01 May 2026, 12:00am",
    closeDate: "31 May 2026, 11:59pm",
    ctaLabel: "Click to Apply",
  },
  {
    id: "diploma",
    name: "MNOU Diploma",
    openDate: "01 May 2026, 12:00am",
    closeDate: "31 May 2026, 11:59pm",
    ctaLabel: "Click to Apply",
  },
];
