import { describe, expect, test } from "bun:test";
import { faculties, facultyPages, programPages, programLevel } from "./academic";
import { departments, departmentHref, departmentPage, getProgramPage } from "./departments";

describe("faculty → department → program catalog", () => {
  test("every faculty and program has exactly one navigable place in the hierarchy", () => {
    const slugs = new Set<string>();
    for (const faculty of faculties) {
      const page = facultyPages[faculty.slug!];
      const children = departments.filter(item => item.facultySlug === faculty.slug);
      expect(children.length).toBeGreaterThan(0);
      const programs = children.flatMap(item => item.programs);
      expect(programs.length).toBe(page.programs.length);
      for (const program of page.programs) {
        expect(programs.filter(item => item.slug === program.slug)).toHaveLength(1);
        expect(slugs.has(program.slug!)).toBe(false);
        slugs.add(program.slug!);
        const detail = getProgramPage(program.slug!)!;
        expect(detail.title).toBe(program.name);
        expect(detail.facultySlug).toBe(faculty.slug);
        const owner = children.find(item => item.slug === detail.departmentSlug)!;
        expect(owner.programs).toContain(program);
        expect(detail.crumbs.at(-2)?.href).toBe(departmentHref(owner));
      }
    }
    expect(slugs.size).toBe(Object.keys(programPages).length);
  });

  test("Business departments contain only their respective programs", () => {
    const business = departments.filter(item => item.facultySlug === "business-and-management-sciences");
    expect(business.map(item => item.slug)).toEqual(["banking-and-finance", "marketing", "human-resource-management"]);
    for (const department of business) expect(department.programs).toHaveLength(2);
    const hrm = business[2];
    expect(hrm.programs.every(item => item.name.includes("Human Resources Management"))).toBe(true);
    expect(departmentPage(hrm).programCount).toBe(2);
    expect(getProgramPage("bba-human-resources-management")?.curriculum.length).toBeGreaterThan(0);
    expect(getProgramPage("bba-human-resources-management")?.detailsPending).not.toBe(true);
  });

  test("missing content and inferred departments remain explicitly marked", () => {
    for (const department of departments) {
      if (department.facultySlug !== "business-and-management-sciences") {
        expect(department.provisional).toBe(true);
        expect(departmentPage(department).description).toContain("awaiting confirmation");
      }
      for (const program of department.programs) {
        if (program.slug === "bba-human-resources-management") continue;
        const detail = getProgramPage(program.slug!)!;
        expect(detail.detailsPending).toBe(true);
        expect(detail.curriculum).toEqual([]);
        expect(detail.facts.some(fact => fact.label === "Duration")).toBe(false);
      }
    }
  });

  test("unknown/inherited keys cannot resolve to program pages", () => {
    for (const slug of ["missing", "constructor", "toString", "__proto__"]) {
      expect(getProgramPage(slug)).toBeUndefined();
    }
  });

  test("diplomas and certificates have their own degree labels", () => {
    expect(programLevel("Diploma in English")).toBe("Diploma");
    expect(programLevel("Certificate Course in English Proficiency")).toBe("Certificate");
    expect(programLevel("Bachelor of Arts (English)")).toBe("Undergraduate");
  });
});
