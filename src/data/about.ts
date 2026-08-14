export interface AboutCrumb {
  label: string;
  href?: string;
}

export interface AboutStat {
  num: string;
  label: string;
}

export interface AboutTimelineItem {
  date: string;
  heading: string;
  body: string;
}

export interface AboutFacultyItem {
  icon: string;
  name: string;
  description: string;
}

export interface AboutPage {
  title: string;
  subtitle: string;
  crumbs: AboutCrumb[];
  intro: string[];
  stats?: AboutStat[];
  statsCols?: 2 | 4;
  statsVariant?: "default" | "quote";
  timelineTitle?: string;
  timeline?: AboutTimelineItem[];
  faculty?: AboutFacultyItem[];
  letter?: { paragraphs: string[]; signature: string; signatureTitle: string };
}

export const aboutTabs = [
  { label: "History", url: "/about/history" },
  { label: "Slogan", url: "/about/slogan" },
  { label: "Chancellor's Message", url: "/about/chancellors-message" },
  { label: "Leadership & Governance", url: "/about/leadership-governance" },
  { label: "Diversity & Inclusion", url: "/about/diversity-inclusion" },
];

const aboutCrumb = (label: string) => [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/history" },
  { label },
];

export const aboutPages: Record<string, AboutPage> = {
  history: {
    title: "Our History",
    subtitle:
      "How Myanmar Nway-Oo University came to be — and the mission that continues to shape its Interim Education Program.",
    crumbs: aboutCrumb("History"),
    intro: [
      "Myanmar Nway-Oo University was established to realize the academic futures of students who lost their chance to continue their education during the Spring Revolution. As a Public Comprehensive Online University, MNOU was built to reach students wherever they are, offering a path back to higher education and continued academic support toward degree completion.",
      "Beyond being the first public university of its kind, MNOU is working toward full institutional autonomy — building a legacy of independent thought and analytical reasoning for the generations of students who follow.",
    ],
    stats: [
      { num: "2022", label: "Year founded" },
      { num: "Oct 7", label: "Founding announcement" },
      { num: "15", label: "Faculties" },
      { num: "1st", label: "Public university of its kind" },
    ],
    timelineTitle: "Milestones",
    timeline: [
      {
        date: "October 7, 2022",
        heading: "Ministry announcement establishes MNOU",
        body: "Announcement No. 15/2022 from the Ministry of Education declared the establishment of Myanmar Nway-Oo University as an education program for students unable to continue their studies in higher education.",
      },
      {
        date: "2022",
        heading: "Opening ceremony and founding correspondence",
        body: "MNOU marked the opening of its Interim Education Program with an official ceremony. The occasion was met with letters of congratulation, including one from the Committee Representing the Pyidaungsu Hluttaw, recognizing the dedication of the faculty, staff, and volunteers who made the program possible.",
      },
      {
        date: "Since 2022",
        heading: "Growth of the Interim Education Program",
        body: "MNOU has grown to encompass fifteen faculties, staffed by teachers and scholars from across Myanmar's universities, delivering academic programs to students who continue their education under difficult circumstances.",
      },
      {
        date: "Ongoing",
        heading: "Toward full institutional autonomy",
        body: "MNOU continues to work toward full institutional autonomy, building a legacy of independent thought and analytical reasoning while contributing to the development of the country's human resources.",
      },
    ],
  },
  slogan: {
    title: "Our Slogan",
    subtitle:
      "The guiding phrase behind Myanmar Nway-Oo University and its Interim Education Program.",
    crumbs: aboutCrumb("Slogan"),
    intro: [
      "MNOU's slogan reflects the spirit behind its founding: that a student's right to learn should not depend on where they are, or on the circumstances that interrupted their studies. It is the guiding phrase behind every faculty, course, and volunteer effort within the Interim Education Program.",
    ],
    stats: [
      { num: "Learning Continues, Wherever You Are", label: "In English" },
      { num: "သင်ယူမှုမပြတ်၊ နေရာမရွေး", label: "In Myanmar" },
    ],
    statsCols: 2,
    statsVariant: "quote",
    timelineTitle: "What it means",
    timeline: [
      {
        date: "Access",
        heading: "Wherever a student is",
        body: "The Interim Education Program was built so that displacement or distance would never again mean the end of a student's education.",
      },
      {
        date: "Continuity",
        heading: "Learning continues",
        body: "Courses, faculty support, and academic pathways are designed to carry students through to degree completion, even under difficult circumstances.",
      },
      {
        date: "Community",
        heading: "A shared commitment",
        body: "The slogan is carried forward by the teachers, scholars, and volunteers from across Myanmar's universities who make the program possible.",
      },
    ],
  },
  "chancellors-message": {
    title: "Chancellor's Message",
    subtitle: "A message from the Office of the Chancellor to the MNOU community.",
    crumbs: aboutCrumb("Chancellor's Message"),
    intro: [
      "A message from the Office of the Chancellor to the students, faculty, and staff of Myanmar Nway-Oo University.",
    ],
    letter: {
      paragraphs: [
        "Dear students,",
        "Myanmar Nway-Oo University exists because your right to an education does not end with circumstance. Since our founding, our faculties, teachers, and volunteers have worked to build a university that reaches you wherever you are, and that carries you forward toward the degree you set out to earn.",
        "We are still working toward full institutional autonomy, and every course we deliver today is part of that longer effort. I am grateful to the faculty and staff who have given their time to this program, and to the students whose persistence gives it purpose.",
        "Thank you for continuing your education with us.",
      ],
      signature: "Office of the Chancellor",
      signatureTitle: "Myanmar Nway-Oo University",
    },
  },
  "leadership-governance": {
    title: "Leadership & Governance",
    subtitle:
      "The bodies that guide MNOU's academic direction and support the Interim Education Program.",
    crumbs: aboutCrumb("Leadership & Governance"),
    intro: [
      "As a Public Comprehensive Online University, MNOU is guided by a governance structure that supports its faculties and the Interim Education Program while the university works toward full institutional autonomy.",
    ],
    faculty: [
      {
        icon: '<path d="M12 2l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5"/>',
        name: "Office of the Chancellor",
        description:
          "Sets institutional direction and represents MNOU in coordination with the Ministry of Education.",
      },
      {
        icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/>',
        name: "Academic Board",
        description:
          "Oversees curriculum, degree standards, and academic policy across all fifteen faculties.",
      },
      {
        icon: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a4 4 0 014-4h8a4 4 0 014 4v2"/>',
        name: "Faculty Deans Council",
        description:
          "Brings together the leadership of MNOU's faculties to coordinate teaching and student support.",
      },
      {
        icon: '<path d="M12 20V10M18 20V4M6 20v-6"/>',
        name: "Quality Assurance Committee",
        description:
          "Reviews program delivery and academic outcomes across the Interim Education Program.",
      },
      {
        icon: '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>',
        name: "Volunteer & Faculty Coordination",
        description:
          "Coordinates the teachers, scholars, and volunteers from across Myanmar's universities who deliver MNOU's courses.",
      },
      {
        icon: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>',
        name: "Registrar's Office",
        description:
          "Manages admissions, academic records, and progress toward degree completion.",
      },
    ],
  },
  "diversity-inclusion": {
    title: "Diversity & Inclusion",
    subtitle:
      "How MNOU works to make education accessible to every student, wherever they are.",
    crumbs: aboutCrumb("Diversity & Inclusion"),
    intro: [
      "MNOU was founded on the principle that every student who lost the chance to continue their education deserves a path back to it. That principle shapes how the university welcomes and supports students today.",
    ],
    stats: [
      { num: "Open", label: "Admission regardless of location" },
      { num: "Online", label: "Reaching students wherever they are" },
      { num: "15", label: "Faculties supporting varied academic paths" },
      { num: "Free", label: "From discrimination in access to education" },
    ],
    timelineTitle: "Our commitments",
    timeline: [
      {
        date: "Access",
        heading: "No student left behind by geography",
        body: "As a Public Comprehensive Online University, MNOU was built specifically to reach students who cannot access a traditional campus.",
      },
      {
        date: "Equity",
        heading: "A path back to education for all",
        body: "MNOU welcomes students who lost their educational rights during the Spring Revolution, regardless of their background or circumstances.",
      },
      {
        date: "Support",
        heading: "A community of teachers and volunteers",
        body: "Faculty and volunteers from across Myanmar's universities contribute their time to make continued learning possible for every student.",
      },
    ],
  },
};
