export type PartnerColor = "blue" | "blue-mid" | "blue-dark" | "blue-darker";

export interface NavLink {
  name: string;
  url: string;
}

export interface Icon {
  paths: string[];
}

export interface Crest extends Icon {
  title: string;
  description: string;
}

export interface TimelineItem {
  date: string;
  mobileDate?: string;
  title: string;
  body: string;
}

export interface NewsCard extends Icon {
  title: string;
  description: string;
}

export interface Partner {
  mark: string;
  name: string;
  url: string;
  color: PartnerColor;
}

export interface FooterLink {
  label: string;
  url: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SocialLink extends Icon {
  label: string;
  href: string;
  target?: string;
  rel?: string;
}

export const nav = {
  logo: "/mnou-original-logo.png",
  brandName: "MNOU",
  brandBurmese: "မြန်မာနွေဦးတက္ကသိုလ်",
  links: [
    { name: "Home", url: "/" },
    { name: "Academic", url: "/academic" },
    { name: "Admission", url: "/admission" },
    { name: "News & Events", url: "/news-and-events" },
    { name: "E-Library", url: "/elibrary" },
    { name: "Research", url: "/research" },
    { name: "About", url: "/about" },
    { name: "Collaboration", url: "/collaboration" },
  ] as NavLink[],
  ctaOutline: { label: "Moodle", url: "#" },
  ctaPrimary: { label: "Apply Now", url: "/admission" },
};

export const hero = {
  eyebrow: "Public Autonomous University · Est. 2022",
  title: [
    { text: "Learning that " },
    { em: "resumed" },
    { text: ", for students who refused to be left behind." },
  ],
  lede: "Myanmar Nway-Oo University was founded during the Spring Revolution to restore the educational rights of students whose studies were interrupted — built with 54 fully cooperative and 15 partner university councils.",
  cta: { label: "Apply Now", href: "#admission" },
};

export const mission = {
  eyebrow: "Our Mission",
  heading: "Four commitments, drawn from the seal.",
  paragraphs: [
    "Since its founding, MNOU has worked to realize the academic futures of students who missed their chance during the Spring Revolution, while contributing to the development of the country's human resources.",
    "Beyond being the first public university of its kind, MNOU is working toward full institutional autonomy — building a legacy of independent thought and analytical reasoning for the generations that follow.",
  ],
  link: { label: "Go to Academic", href: "/academic" },
  crests: [
    {
      title: "Growth",
      description: "The tree — steady development of programs, faculty, and student capacity year on year.",
      paths: [
        "M12 3c-2 2-3 4-3 6 0 2 1 3 2 3M12 3c2 2 3 4 3 6 0 2-1 3-2 3M9 9c-1.5 0-3 1-3 2.5S7.5 14 9 14M15 9c1.5 0 3 1 3 2.5S16.5 14 15 14M12 12v9M9 21h6",
      ],
    },
    {
      title: "Enlightenment",
      description: "The candles — accessible learning that keeps burning for students, wherever they study from.",
      paths: [
        "M7 21h1v-6H7v6zm4.5 0h1v-6h-1v6zM16 21h1v-6h-1v6zM8 12c0-2.5-1-4-1-4h2s1 1.5 1 4M12 12c0-2.5-1-4-1-4h2s1 1.5 1 4M16.5 12c0-2.5-1-4-1-4h2s1 1.5 1 4M4 21h16",
      ],
    },
    {
      title: "Vision",
      description: "The eye — a watchful, transparent institution answerable to the students it serves.",
      paths: ["M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z", "M12 9a3 3 0 100 6 3 3 0 000-6z"],
    },
    {
      title: "Knowledge",
      description: "The book — a curriculum shaped by teachers and scholars from across Myanmar's universities.",
      paths: [
        "M3 5.5C4.5 4.5 7 4 9 4.5c1.4.3 2.6 1 3 1.7.4-.7 1.6-1.4 3-1.7 2-.5 4.5 0 6 1V18c-1.5-1-4-1.5-6-1-1.4.3-2.6 1-3 1.7-.4-.7-1.6-1.4-3-1.7-2-.5-4.5 0-6 1V5.5z",
        "M12 6.2V19.5",
      ],
    },
  ] as Crest[],
};

export const stats = [
  { value: "2022", label: "Established" },
  { value: "90", label: "Courses" },
  { value: "7,000", label: "Students" },
  { value: "11,000", label: "Enrollments" },
];

export const admission = {
  eyebrow: "Admission",
  heading: "Six paths in, one place to start.",
  lede: "Students meeting any of the qualifications on the right can apply for entrance to MNOU — no matter which route their education took.",
  cta: { label: "Explore Admission", href: "/admission" },
  eligibility: [
    "Holders of BECA certificates",
    "Completed high school certified by ethnic education boards",
    "Completed high school certified by borderline-based migrant education boards",
    "Completed IGCSE \"O\" Level",
    "GED score averaging 145 or above",
    "Completed Matriculation exam before 2020",
  ],
};

export const history = {
  eyebrow: "History",
  heading: "From an open-access platform to a public university.",
  timeline: [
    {
      date: "Jul 2020",
      mobileDate: "July 7, 2020",
      title: "Open Access Education Platform launches",
      body: "The platform that would later become MNOU begins operating, offering a route back into education for students whose studies had been disrupted.",
    },
    {
      date: "Oct 2021",
      title: "Five working groups formed",
      body: "Following a recommendation to restart interrupted learning through an Open University model, the Ministry of Education gathers CDM teachers, staff, students and alumni into the OU Policy, Admin, Subject, Technical and Special Policy teams.",
    },
    {
      date: "Mid 2022",
      title: "Renamed Myanmar Nway-Oo University",
      body: "Following discussion among members, the platform is renamed MNOU, and subject groups are contacted to begin organizing teaching activities.",
    },
    {
      date: "Aug 14, 2022",
      title: "Steering committee established",
      body: "An 11-member temporary steering committee for Myanmar Nway-Oo University is formed to initiate teaching activities.",
    },
    {
      date: "Oct 7, 2022",
      title: "Recognized as a public autonomous university",
      body: "The Minister of Education formally recognizes MNOU as a public autonomous university, by announcement No. 15/2022.",
    },
  ] as TimelineItem[],
};

export const news = {
  heading: "News & events",
  viewAll: { label: "View all", href: "/news-events" },
  cards: [
    {
      title: "Opening Ceremony",
      description: "Opening updates, welcome sessions, and ceremony highlights from across MNOU's faculties.",
      paths: ["M4 21V9l8-5 8 5v12M9 21v-6h6v6"],
    },
    {
      title: "Announcements",
      description: "Operational notices, schedule changes, and university-wide updates for students and staff.",
      paths: ["M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9", "M13.7 21a2 2 0 01-3.4 0"],
    },
    {
      title: "News",
      description: "Recent stories, program launches, and campus activities from around the university.",
      paths: ["M4 19.5A2.5 2.5 0 016.5 17H20M4 4.5A2.5 2.5 0 016.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15z"],
    },
  ] as NewsCard[],
};

export const collab = {
  eyebrow: "Collaboration",
  heading: "Who collaborates with us",
  lede: "MNOU works hand in hand with interim university councils across the country to deliver the Interim Education Program.",
  note: "Logos shown are sample placeholders representing each partner institution.",
  partners: [
    {
      mark: "IAC",
      name: "Interim Administrative Council (Monywa University)",
      url: "https://www.facebook.com/people/Monywa-University-Interim-Administrative-Council/100067855294477/",
      color: "blue",
    },
    { mark: "IUC", name: "Interim University Council (Bhamo)", url: "https://www.mnou.university/", color: "blue-mid" },
    { mark: "UCT", name: "University Council (Taunggok University)", url: "https://www.mnou.university/", color: "blue-dark" },
    {
      mark: "HTU",
      name: "Hinthada Technological University IUAC",
      url: "https://www.facebook.com/htuiuac",
      color: "blue-darker",
    },
    {
      mark: "BUC",
      name: "Bago University Interim Administrative Council",
      url: "https://www.facebook.com/iac.bagouniversity",
      color: "blue",
    },
    {
      mark: "UON",
      name: "University of Nursing (Mandalay) — Interim University Council",
      url: "https://www.facebook.com/IUCUONMandalay",
      color: "blue-mid",
    },
    {
      mark: "NUAC",
      name: "National University of Arts and Culture — Yangon",
      url: "https://www.facebook.com/IUCUONMandalay",
      color: "blue-dark",
    },
    {
      mark: "UMC",
      name: "University of Mandalay Interim Council",
      url: "https://www.facebook.com/umic22222",
      color: "blue-darker",
    },
    {
      mark: "YAU",
      name: "Yezin Agricultural University Interim Council",
      url: "https://www.facebook.com/profile.php?id=100067551173044",
      color: "blue",
    },
    {
      mark: "DTU",
      name: "Dawei Technological University Council",
      url: "https://www.facebook.com/dtuinterimcouncil",
      color: "blue-mid",
    },
    { mark: "ILU", name: "Interim Lashio University Council", url: "https://www.facebook.com/LsoUC21", color: "blue-dark" },
    {
      mark: "NMC",
      name: "Interim National Management Degree College Council",
      url: "https://www.facebook.com/profile.php?id=100069636201197",
      color: "blue-darker",
    },
    {
      mark: "IVS",
      name: "Interim University Council — Veterinary Science",
      url: "https://www.facebook.com/iuacuvs",
      color: "blue",
    },
    {
      mark: "KUC",
      name: "Kyaukse University Administrative Council",
      url: "https://www.facebook.com/iac.kyaukseuniversity",
      color: "blue-mid",
    },
    {
      mark: "MUC",
      name: "Maubin University Interim Administrative Council",
      url: "https://www.facebook.com/iac.kyaukseuniversity",
      color: "blue-dark",
    },
    {
      mark: "SMV",
      name: "Singapore-Myanmar Vocational Training Institute",
      url: "https://www.mnou.university/",
      color: "blue-darker",
    },
    {
      mark: "WYU",
      name: "West Yangon University — Interim Administrative Council",
      url: "https://www.mnou.university/",
      color: "blue",
    },
  ] as Partner[],
};

export const footer = {
  brand: {
    logo: "/mnou-original-logo.png",
    name: "MNOU",
    description:
      "Public Comprehensive Online University, providing academic programs to students who have lost their educational rights.",
  },
  columns: [
    {
      title: "About Us",
      links: [
        { label: "History", url: "#" },
        { label: "Slogan", url: "#" },
        { label: "Chancellor's Message", url: "#" },
        { label: "Leadership & Governance", url: "#" },
        { label: "Diversity & Inclusion", url: "#" },
      ],
    },
    {
      title: "Admission",
      links: [
        { label: "Academic Calendar", url: "/admission" },
        { label: "Admission Rules", url: "/admission" },
      ],
    },
    {
      title: "Academics",
      links: [
        { label: "Faculty & School", url: "/academic/faculty-school" },
        { label: "E-Library", url: "/elibrary" },
        { label: "Degree Program", url: "/academic/degree-program" },
        { label: "Quality Assurance", url: "/academic/quality-assurance" },
      ],
    },
    {
      title: "Research",
      links: [
        { label: "Key Areas", url: "#" },
        { label: "Research Centers", url: "#" },
        { label: "Collaboration", url: "/collaboration" },
      ],
    },
  ] as FooterColumn[],
  copyright: "© 2024 MNOU. All rights reserved",
  socials: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/mnou2022",
      target: "_blank",
      rel: "noopener",
      paths: ["M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0022 12z"],
    },
    {
      label: "X",
      href: "#",
      paths: ["M18.9 2H22l-7.6 8.6L23 22h-6.6l-5.2-6.6L5.2 22H2l8.1-9.2L1.5 2h6.8l4.7 6.1L18.9 2z"],
    },
    {
      label: "Telegram",
      href: "#",
      paths: ["M22 3L2.5 10.7c-1.2.5-1.2 1.2-.2 1.5l4.9 1.5 1.9 5.9c.2.6.4.8.9.8.4 0 .6-.2.8-.4l2.5-2.4 4.9 3.6c.9.5 1.5.2 1.7-.8L22 3z"],
    },
  ] as SocialLink[],
};
