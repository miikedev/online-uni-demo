import { facultyPages, programPages, type ProgramPage, type FacultyPage } from "./academic";

export interface Department {
  slug: string;
  name: string;
  facultySlug: string;
  programs: FacultyPage["programs"];
  provisional: boolean;
}

const businessSlug = "business-and-management-sciences";
const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function subjectFor(name: string): string {
  // Provisional subject groupings, not claims about official departments.
  if (name.includes("English")) return "English";
  if (name.includes("Law")) return "Law";
  const subject = name.match(/\(([^)]+)\)/)?.[1];
  if (subject && !["BVSc", "LLB"].includes(subject)) return subject;
  return name.replace(/^(Bachelor of |Diploma in |Certificate Course in )/, "").replace(/ \([^)]+\)$/, "");
}

export const departments: Department[] = Object.entries(facultyPages).flatMap(([facultySlug, faculty]) => {
  const groups = new Map<string, Department>();
  for (const program of faculty.programs) {
    const business = facultySlug === businessSlug;
    const subject = business
      ? program.name.includes("Human Resources") ? "Human Resource Management"
        : program.name.includes("Marketing") ? "Marketing" : "Banking and Finance"
      : subjectFor(program.name);
    const slug = slugify(subject);
    let department = groups.get(slug);
    if (!department) {
      department = { slug, name: `Department of ${subject}`, facultySlug, programs: [], provisional: !business };
      groups.set(slug, department);
    }
    department.programs.push(program);
  }
  const result = [...groups.values()];
  return facultySlug === businessSlug
    ? result.sort((a, b) => ["banking-and-finance", "marketing", "human-resource-management"].indexOf(a.slug) - ["banking-and-finance", "marketing", "human-resource-management"].indexOf(b.slug))
    : result;
});

export const departmentHref = (department: Department) =>
  `/academic/departments/${department.facultySlug}/${department.slug}`;

export function departmentPage(department: Department): FacultyPage {
  const faculty = facultyPages[department.facultySlug];
  return {
    title: department.name,
    subtitle: department.provisional ? `${faculty.title} — department grouping awaiting confirmation.` : faculty.title,
    crumbs: [
      { label: "Home", href: "/" },
      { label: "Academics", href: "/academic/faculty-school" },
      { label: faculty.title, href: `/academic/faculties/${department.facultySlug}` },
      { label: department.name },
    ],
    description: department.provisional
      ? `Programs grouped by subject within the ${faculty.title}. Official department names and membership are awaiting confirmation.`
      : `Programs offered by the ${department.name}, ${faculty.title}.`,
    programCount: department.programs.length,
    programs: department.programs,
  };
}

/** Enrich details without mutating the base catalog or creating circular imports. */
export function getProgramPage(slug: string): ProgramPage | undefined {
  if (!Object.hasOwn(programPages, slug)) return undefined;
  const page = programPages[slug];
  const department = departments.find(item => item.programs.some(program => program.slug === slug));
  if (!department) return page;
  return {
    ...page,
    departmentSlug: department.slug,
    departmentName: department.name,
    subtitle: department.provisional ? `${page.subtitle} — department grouping awaiting confirmation.` : page.subtitle,
    crumbs: [
      ...departmentPage(department).crumbs.slice(0, -1),
      { label: department.name, href: departmentHref(department) },
      { label: page.title },
    ],
    facts: [
      ...page.facts.filter(fact => fact.label !== "Department"),
      { label: department.provisional ? "Department (provisional)" : "Department", value: department.name.replace(/^Department of /, "") },
    ],
  };
}
