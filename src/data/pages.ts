export interface ComingSoonPage {
  label: string;
  subtitle: string;
  description: string;
}

export interface ErrorPageContent {
  eyebrow: string;
  headline: string;
  lede: string;
  ctas: { label: string; href?: string; reload?: boolean; style: "primary" | "outline" }[];
}

export const errorPages = {
  404: {
    eyebrow: "Error · Page Not Found",
    headline: "This page took a different path.",
    lede: "The page you're looking for may have moved, been renamed, or never existed. The rest of MNOU — admissions, faculties, research and the library — is still exactly where you left it.",
    ctas: [{ label: "Back to Home", href: "/", style: "primary" }],
  },
  500: {
    eyebrow: "Error · Server Problem",
    headline: "Something went wrong on our end.",
    lede: "An unexpected error occurred while processing your request. This isn't something you did — our team has been notified and is working on it. Please try again in a moment.",
    ctas: [
      { label: "Try Again", reload: true, style: "primary" },
      { label: "Back to Home", href: "/", style: "outline" },
    ],
  },
} satisfies Record<number, ErrorPageContent>;

export const comingSoonPages = {
  admission: {
    label: "Admission",
    subtitle: "Full admission details, academic calendar, and application steps for MNOU's Interim Education Program.",
    description:
      "We're finishing the full admission pages — academic calendar, entry requirements, and the application process. In the meantime, check the eligibility overview on our homepage.",
  },
  elibrary: {
    label: "E-Library",
    subtitle: "Digital resources, course readings, and reference materials for MNOU students and faculty.",
    description:
      "The E-Library is being built out with digital course materials and reference resources. Check back soon.",
  },
  research: {
    label: "Research",
    subtitle: "Key research areas, centers, and collaboration opportunities across MNOU's faculties.",
    description: "Details on MNOU's research areas, centers, and collaboration opportunities are on their way.",
  },
} satisfies Record<string, ComingSoonPage>;
