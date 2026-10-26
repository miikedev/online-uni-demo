import type { AboutCrumb } from "~/data/about";

export const academicTabs = [
  { label: "Faculty & School", url: "/academic/faculty-school" },
  { label: "Degree Program", url: "/academic/degree-program" },
  { label: "Quality Assurance", url: "/academic/quality-assurance" },
  { label: "Admission", url: "/academic/admission" },
];

export const academicCrumb = (label: string): AboutCrumb[] => [
  { label: "Home", href: "/" },
  { label: "Academics", href: "/academic/faculty-school" },
  { label },
];

export const facultyIndexPage = {
  title: "Faculty & School",
  subtitle:
    "MNOU's fifteen faculties, each offering diploma and undergraduate programs under the Interim Education Program.",
  crumbs: academicCrumb("Faculty & School"),
};

export const degreePages = {
  "degree-program": {
    title: "Degree Program",
    subtitle:
      "Diploma, undergraduate, and post-graduate programs offered across MNOU's fifteen faculties as part of the Interim Education Program.",
    crumbs: academicCrumb("Degree Program"),
  },
  "quality-assurance": {
    title: "Quality Assurance",
    subtitle:
      "MNOU's approach to academic quality, standards, and continuous improvement across its faculties.",
    crumbs: academicCrumb("Quality Assurance"),
  },
};

export interface Faculty {
  id: string;
  idx: string;
  name: string;
  burmese: string;
  icon: string;
  slug?: string;
}

export const faculties: Faculty[] = [
  {
    id: "political-studies",
    slug: "political-studies",
    idx: "01",
    name: "Faculty of Political Studies",
    burmese: "နိုင်ငံရေးလေ့လာမှုပညာ မဟာဌာန",
    icon: '<path d="M4 21h16M6 21V10l6-5 6 5v11M10 21v-6h4v6"/>',
  },
  {
    id: "english",
    slug: "english",
    idx: "02",
    name: "Faculty of English",
    burmese: "အင်္ဂလိပ်ဘာသာ မဟာဌာန",
    icon: '<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>',
  },
  {
    id: "agriculture",
    slug: "agriculture",
    idx: "03",
    name: "Faculty of Agriculture",
    burmese: "စိုက်ပျိုးရေးပညာ မဟာဌာန",
    icon: '<path d="M12 22V12M12 12C12 8 9 6 5 6c0 4 2 7 7 7zM12 12c0-5 3-8 7-8 0 5-2 9-7 9z"/>',
  },
  {
    id: "law",
    slug: "law",
    idx: "04",
    name: "Faculty of Law",
    burmese: "ဥပဒေပညာမဟာဌာန",
    icon: '<path d="M12 3v18M5 8l-3 6a4 4 0 008 0zM19 8l-3 6a4 4 0 008 0zM5 8h14M3 21h18"/>',
  },
  {
    id: "languages-and-literature",
    slug: "languages-and-literature",
    idx: "05",
    name: "Faculty of Languages and Literature",
    burmese: "ဘာသာစကားနှင့် စာပေမဟာဌာန",
    icon: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20M4 4.5A2.5 2.5 0 016.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15z"/>',
  },
  {
    id: "natural-science",
    slug: "natural-science",
    idx: "06",
    name: "Faculty of Natural Science",
    burmese: "သဘာ၀သိပ္ပံမဟာဌာန",
    icon: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/>',
  },
  {
    id: "cooperatives",
    slug: "cooperatives",
    idx: "07",
    name: "Faculty of Cooperatives",
    burmese: "သမဝါယမဘာသာရပ်မဟာဌာန",
    icon: '<path d="M17 20v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M10 10a4 4 0 100-8 4 4 0 000 8zM23 20v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>',
  },
  {
    id: "technology",
    slug: "technology",
    idx: "08",
    name: "Faculty of Technology",
    burmese: "နည်းပညာမဟာဌာန",
    icon: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M4.5 19.5l2-2M17.5 6.5l2-2"/>',
  },
  {
    id: "veterinary-medicine-and-animal-science",
    slug: "veterinary-medicine-and-animal-science",
    idx: "09",
    name: "Faculty of Veterinary Medicine and Animal Science",
    burmese: "တိရစ္ဆာန်ဆေးပညာမဟာဌာန",
    icon: '<circle cx="7" cy="9" r="1.6"/><circle cx="12" cy="6.5" r="1.6"/><circle cx="17" cy="9" r="1.6"/><path d="M12 22c-3 0-5-2-5-4.2 0-2.2 2.2-3.3 2.2-5.3 0-1 1.2-1.5 2.8-1.5s2.8.5 2.8 1.5c0 2 2.2 3.1 2.2 5.3 0 2.2-2 4.2-5 4.2z"/>',
  },
  {
    id: "statistics",
    slug: "statistics",
    idx: "10",
    name: "Faculty of Statistics",
    burmese: "စာရင်းအင်းပညာမဟာဌာန",
    icon: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  },
  {
    id: "economics",
    slug: "economics",
    idx: "11",
    name: "Faculty of Economics",
    burmese: "ဘောဂဗေဒမဟာဌာန",
    icon: '<path d="M3 17l6-6 4 4 8-8M21 7v6h-6"/>',
  },
  {
    id: "earth-science",
    slug: "earth-science",
    idx: "12",
    name: "Faculty of Earth Science",
    burmese: "မြေကမ္ဘာသိပ္ပံမဟာဌာန",
    icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 4 5.8 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.8-4-9s1.5-6.5 4-9z"/>',
  },
  {
    id: "performing-arts-and-visual-arts",
    slug: "performing-arts-and-visual-arts",
    idx: "13",
    name: "Faculty of Performing Arts and Visual Arts",
    burmese: "ယဥ်ကျေးမှုနှင့်အနုပညာမဟာဌာန",
    icon: '<path d="M12 3a9 9 0 00-1 17.9c1 .1 1.4-.5 1.4-1v-1.7c-2.6.6-3.2-1.1-3.2-1.1-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.3-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.6-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 015 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.6 1 1.5 1 2.6 0 3.8-2.3 4.6-4.5 4.9.4.3.7 1 .7 2v3c0 .5.4 1.1 1.4 1A9 9 0 0012 3z"/>',
  },
  {
    id: "business-and-management-sciences",
    idx: "14",
    name: "Faculty of Business and Management Sciences",
    burmese: "စီးပွားရေးနှင့်စီမံခန့်ခွဲမှုသိပ္ပံမဟာဌာန",
    icon: '<rect x="3" y="8" width="18" height="12" rx="1.5"/><path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2"/>',
    slug: "business-and-management-sciences",
  },
  {
    id: "humanities-and-social-science",
    slug: "humanities-and-social-science",
    idx: "15",
    name: "Faculty of Humanities and Social Science",
    burmese: "လူသားပညာနှင့် လူမှုရေးသိပ္ပံမဟာဌာန",
    icon: '<circle cx="9" cy="8" r="3"/><path d="M2 21v-1a5 5 0 015-5h4a5 5 0 015 5v1"/><circle cx="18" cy="9" r="2.4"/><path d="M17 21v-1a4 4 0 00-1.4-3"/>',
  },
];

export function programLevel(name: string): string {
  if (name.startsWith("Diploma")) return "Diploma";
  if (name.startsWith("Certificate")) return "Certificate";
  return "Undergraduate";
}

export interface FacultyProgram {
  name: string;
  slug?: string;
}

export interface FacultyPage {
  title: string;
  subtitle: string;
  crumbs: AboutCrumb[];
  programCount: number;
  description: string;
  programs: FacultyProgram[];
}

const facultyPageCrumb = (label: string): AboutCrumb[] => [
  { label: "Home", href: "/" },
  { label: "Academics", href: "/academic/faculty-school" },
  { label },
];

export const facultyPages: Record<string, FacultyPage> = {
  "business-and-management-sciences": {
    title: "Faculty of Business and Management Sciences",
    subtitle:
      "စီးပွားရေးနှင့်စီမံခန့်ခွဲမှုသိပ္ပံမဟာဌာန — Undergraduate programs in commerce and business administration, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of Business and Management Sciences"),
    programCount: 6,
    description:
      "All undergraduate programs run under the Faculty of Business and Management Sciences as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Bachelor of Commerce (Banking and Finance)" },
      { name: "Bachelor of Commerce (Human Resources Management)" },
      { name: "Bachelor of Commerce (Marketing Management)" },
      { name: "Bachelor of Business Administration (Finance)" },
      { name: "Bachelor of Business Administration (Marketing)" },
      {
        name: "Bachelor of Business Administration (Human Resources Management)",
        slug: "bba-human-resources-management",
      },
    ],
  },
  "political-studies": {
    title: "Faculty of Political Studies",
    subtitle:
      "နိုင်ငံရေးလေ့လာမှုပညာ မဟာဌာန — Undergraduate programs in political science and governance, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of Political Studies"),
    programCount: 3,
    description:
      "All undergraduate programs run under the Faculty of Political Studies as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Bachelor of Arts (Political Science)" },
      { name: "Bachelor of Arts (International Relations)" },
      { name: "Diploma in Political Science" },
    ],
  },
  english: {
    title: "Faculty of English",
    subtitle:
      "အင်္ဂလိပ်ဘာသာ မဟာဌာန — Undergraduate programs in English language and literature, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of English"),
    programCount: 3,
    description:
      "All undergraduate programs run under the Faculty of English as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Bachelor of Arts (English)" },
      { name: "Diploma in English" },
      { name: "Certificate Course in English Proficiency" },
    ],
  },
  agriculture: {
    title: "Faculty of Agriculture",
    subtitle:
      "စိုက်ပျိုးရေးပညာ မဟာဌာန — Undergraduate programs in agricultural science and extension, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of Agriculture"),
    programCount: 2,
    description:
      "All undergraduate programs run under the Faculty of Agriculture as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Bachelor of Agricultural Science" },
      { name: "Diploma in Agricultural Extension" },
    ],
  },
  law: {
    title: "Faculty of Law",
    subtitle:
      "ဥပဒေပညာမဟာဌာန — Undergraduate programs in law and legal studies, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of Law"),
    programCount: 2,
    description:
      "All undergraduate programs run under the Faculty of Law as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Bachelor of Law (LLB)" },
      { name: "Diploma in Law" },
    ],
  },
  "languages-and-literature": {
    title: "Faculty of Languages and Literature",
    subtitle:
      "ဘာသာစကားနှင့် စာပေမဟာဌာန — Undergraduate programs in languages, literature, and information studies, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of Languages and Literature"),
    programCount: 3,
    description:
      "All undergraduate programs run under the Faculty of Languages and Literature as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Bachelor of Arts (Myanmar)" },
      { name: "Bachelor of Arts (Oriental Studies)" },
      { name: "Bachelor of Arts (Library and Information Studies)" },
    ],
  },
  "natural-science": {
    title: "Faculty of Natural Science",
    subtitle:
      "သဘာ၀သိပ္ပံမဟာဌာန — Undergraduate programs in the natural sciences and mathematics, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of Natural Science"),
    programCount: 6,
    description:
      "All undergraduate programs run under the Faculty of Natural Science as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Bachelor of Science (Botany)" },
      { name: "Bachelor of Science (Chemistry)" },
      { name: "Bachelor of Science (Biochemistry)" },
      { name: "Bachelor of Science (Physics)" },
      { name: "Bachelor of Science (Zoology)" },
      { name: "Bachelor of Science (Mathematics)" },
    ],
  },
  cooperatives: {
    title: "Faculty of Cooperatives",
    subtitle:
      "သမဝါယမဘာသာရပ်မဟာဌာန — Undergraduate programs in cooperative studies and management, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of Cooperatives"),
    programCount: 2,
    description:
      "All undergraduate programs run under the Faculty of Cooperatives as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Bachelor of Science (Cooperative Studies)" },
      { name: "Diploma in Cooperative Management" },
    ],
  },
  technology: {
    title: "Faculty of Technology",
    subtitle:
      "နည်းပညာမဟာဌာန — Undergraduate programs in technology and computing, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of Technology"),
    programCount: 3,
    description:
      "All undergraduate programs run under the Faculty of Technology as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Bachelor of Science (Computer Science)" },
      { name: "Certificate Course in Geographic Information System, GIS" },
      { name: "Diploma in Information Technology" },
    ],
  },
  "veterinary-medicine-and-animal-science": {
    title: "Faculty of Veterinary Medicine and Animal Science",
    subtitle:
      "တိရစ္ဆာန်ဆေးပညာမဟာဌာန — Undergraduate programs in veterinary medicine and animal science, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of Veterinary Medicine and Animal Science"),
    programCount: 2,
    description:
      "All undergraduate programs run under the Faculty of Veterinary Medicine and Animal Science as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Bachelor of Veterinary Science (BVSc)" },
      { name: "Diploma in Animal Husbandry" },
    ],
  },
  statistics: {
    title: "Faculty of Statistics",
    subtitle:
      "စာရင်းအင်းပညာမဟာဌာန — Undergraduate programs in statistics and data analysis, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of Statistics"),
    programCount: 2,
    description:
      "All undergraduate programs run under the Faculty of Statistics as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Bachelor of Science (Statistics)" },
      { name: "Diploma in Applied Statistics" },
    ],
  },
  economics: {
    title: "Faculty of Economics",
    subtitle:
      "ဘောဂဗေဒမဟာဌာန — Undergraduate programs in economics and economic analysis, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of Economics"),
    programCount: 2,
    description:
      "All undergraduate programs run under the Faculty of Economics as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Bachelor of Science (Economics)" },
      { name: "Diploma in Economics" },
    ],
  },
  "earth-science": {
    title: "Faculty of Earth Science",
    subtitle:
      "မြေကမ္ဘာသိပ္ပံမဟာဌာန — Undergraduate programs in geoscience and earth science, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of Earth Science"),
    programCount: 4,
    description:
      "All undergraduate programs run under the Faculty of Earth Science as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Certificate Course in Engineering Geology" },
      { name: "Certificate Course in Exploration and Production Geology" },
      { name: "Bachelor of Science (Geoscience)" },
      { name: "Bachelor of Science (Geography)" },
    ],
  },
  "performing-arts-and-visual-arts": {
    title: "Faculty of Performing Arts and Visual Arts",
    subtitle:
      "ယဥ်ကျေးမှုနှင့်အနုပညာမဟာဌာန — Undergraduate programs in the performing and visual arts, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of Performing Arts and Visual Arts"),
    programCount: 5,
    description:
      "All undergraduate programs run under the Faculty of Performing Arts and Visual Arts as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Bachelor of Arts (Sculpture)" },
      { name: "Bachelor of Arts (Painting)" },
      { name: "Bachelor of Arts (Music)" },
      { name: "Bachelor of Arts (Dramatic Arts)" },
      { name: "Bachelor of Arts (Cinema and Drama)" },
    ],
  },
  "humanities-and-social-science": {
    title: "Faculty of Humanities and Social Science",
    subtitle:
      "လူသားပညာနှင့် လူမှုရေးသိပ္ပံမဟာဌာန — Undergraduate programs in the humanities and the social sciences, delivered as part of MNOU's Interim Education Program.",
    crumbs: facultyPageCrumb("Faculty of Humanities and Social Science"),
    programCount: 4,
    description:
      "All undergraduate programs run under the Faculty of Humanities and Social Science as part of MNOU's Interim Education Program.",
    programs: [
      { name: "Bachelor of Arts (Anthropology)" },
      { name: "Bachelor of Arts (History)" },
      { name: "Bachelor of Arts (Philosophy)" },
      { name: "Bachelor of Arts (Library and Information Studies)" },
    ],
  },
};

// Stable faculty-scoped URLs distinguish identically named programs.
for (const [facultySlug, page] of Object.entries(facultyPages)) {
  page.programs = page.programs.map(program => ({
    ...program,
    slug: program.slug ?? `${facultySlug}-${program.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
  }));
}

export interface ProgramPage {
  title: string;
  subtitle: string;
  crumbs: AboutCrumb[];
  facts: { label: string; value: string }[];
  overview: string;
  objectives: string[];
  curriculum: string[];
  careers: string[];
  applyNote: string;
  facultySlug: string;
  facultyName: string;
  facultyBurmese: string;
  departmentSlug?: string;
  departmentName?: string;
  detailsPending?: boolean;
}

export const programPages: Record<string, ProgramPage> = {
  "bba-human-resources-management": {
    title: "Bachelor of Business Administration (Human Resources Management)",
    subtitle:
      "An undergraduate program from the Faculty of Business and Management Sciences, focused on recruitment, workforce planning, and organizational development for Myanmar's public and private sectors.",
    crumbs: [
      { label: "Home", href: "/" },
      { label: "Academics", href: "/academic/faculty-school" },
      {
        label: "Business and Management Sciences",
        href: "/academic/faculties/business-and-management-sciences",
      },
      { label: "HR Management", href: "/academic/departments/business-and-management-sciences/human-resource-management" },
      { label: "BBA (HRM)" },
    ],
    facts: [
      { label: "Faculty", value: "Business & Management Sciences" },
      { label: "Department", value: "Human Resource Management" },
      { label: "Degree Level", value: "Undergraduate" },
      { label: "Duration", value: "4 Years" },
      { label: "Mode of Study", value: "Online / Interim Education Program" },
    ],
    overview:
      "The Bachelor of Business Administration (Human Resources Management) prepares students to plan, staff, and develop the workforce of Myanmar's public offices, enterprises, and non-profit organizations. The program combines core business administration foundations with a concentration in recruitment, employee relations, compensation, and organizational development, delivered through MNOU's Interim Education Program for students who have lost their educational rights.",
    objectives: [
      "Build a solid foundation in management, accounting, and organizational behavior.",
      "Develop practical skills in recruitment, training, performance appraisal, and compensation planning.",
      "Apply labour law and workplace ethics within Myanmar's regulatory context.",
      "Strengthen leadership, communication, and decision-making abilities for HR roles.",
    ],
    curriculum: [
      "Principles of Management",
      "Human Resource Management",
      "Organizational Behavior",
      "Financial & Managerial Accounting",
      "Labour Law & Industrial Relations",
      "Recruitment & Selection",
      "Compensation & Benefits",
      "Training & Development",
      "Business Communication",
      "Strategic Human Resource Management",
    ],
    careers: [
      "Human Resources Officer / Executive",
      "Recruitment & Talent Acquisition Specialist",
      "Training & Development Coordinator",
      "Compensation & Benefits Analyst",
      "Administrative or People-Operations roles across public and private sectors",
    ],
    applyNote:
      "Admissions for this program follow MNOU's general Interim Education Program requirements.",
    facultySlug: "business-and-management-sciences",
    departmentSlug: "human-resource-management",
    departmentName: "Department of Human Resource Management",
    facultyName: "Business and Management Sciences",
    facultyBurmese: "စီးပွားရေးနှင့်စီမံခန့်ခွဲမှုသိပ္ပံမဟာဌာန",
  },
};

// Preserve supplied detail content; never fabricate curricula or durations.
for (const [facultySlug, faculty] of Object.entries(facultyPages)) {
  for (const program of faculty.programs) {
    if (!program.slug || Object.hasOwn(programPages, program.slug)) continue;
    programPages[program.slug] = {
      title: program.name,
      subtitle: faculty.title,
      crumbs: [
        { label: "Home", href: "/" },
        { label: "Academics", href: "/academic/faculty-school" },
        { label: faculty.title, href: `/academic/faculties/${facultySlug}` },
        { label: program.name },
      ],
      facts: [
        { label: "Faculty", value: faculty.title.replace(/^Faculty of /, "") },
        { label: "Degree Level", value: programLevel(program.name) },
      ],
      overview: "Further program details will be published when available.",
      objectives: [], curriculum: [], careers: [],
      applyNote: "Visit Admission Information for updates on applications.",
      facultySlug,
      facultyName: faculty.title.replace(/^Faculty of /, ""),
      facultyBurmese: faculties.find(item => item.slug === facultySlug)?.burmese ?? "",
      detailsPending: true,
    };
  }
}

export interface DegreeCategory {
  id: string;
  label: string;
  programs: string[];
}

export const programUrls: Record<string, string> = {
  "Bachelor of Business Administration (Human Resources Management)":
    "/academic/programs/bba-human-resources-management",
};

export const degreePrograms: DegreeCategory[] = [
  {
    id: "diploma",
    label: "Diploma",
    programs: [
      "Certificate Course in Engineering Geology",
      "Certificate Course in Exploration and Production Geology",
    ],
  },
  {
    id: "undergraduate",
    label: "Undergraduate",
    programs: [
      "Bachelor of Science (Geoscience)",
      "Bachelor of Science (Botany)",
      "Bachelor of Science (Mathematics)",
      "Bachelor of Arts (Sculpture)",
      "Bachelor of Arts (Painting)",
      "Bachelor of Arts (Music)",
      "Bachelor of Arts (Dramatic Arts)",
      "Bachelor of Arts (Cinema and Drama)",
      "Bachelor of Arts (Myanmar)",
      "Bachelor of Arts (English)",
      "Bachelor of Law (LLB)",
      "Bachelor of Arts (Library and Information Studies)",
      "Bachelor of Arts (Oriental Studies)",
      "Bachelor of Arts (Anthropology)",
      "Bachelor of Arts (History)",
      "Bachelor of Arts (Philosophy)",
      "Bachelor of Science (Chemistry)",
      "Bachelor of Science (Biochemistry)",
      "Bachelor of Arts (Geography)",
      "Bachelor of Science (Zoology)",
      "Bachelor of Science (Computer Science)",
      "Bachelor of Agricultural Science",
      "Bachelor of Science (Physics)",
      "Certificate Course in Geographic Information System, GIS",
      "Bachelor of Science (Industrial Chemistry)",
      "Bachelor of Commerce (Banking and Finance)",
      "Bachelor of Commerce (Human Resources Management)",
      "Bachelor of Commerce (Marketing Management)",
      "Bachelor of Business Administration (Finance)",
      "Bachelor of Business Administration (Marketing)",
      "Bachelor of Business Administration (Human Resources Management)",
    ],
  },
  {
    id: "postgraduate",
    label: "Post-graduate",
    programs: [],
  },
];
