export interface ComingSoonPage {
  label: string;
  subtitle: string;
  description: string;
}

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
