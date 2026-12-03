import { describe, expect, test } from "bun:test";
import { groupPartners, partnerCategories } from "./partner-categories";
import { partners } from "./partners";

describe("collaboration categories", () => {
  test("preserves all existing partners and their classification", () => {
    const groups = groupPartners(partnerCategories, partners);
    expect(groups.map(group => [group.id, group.partners.length])).toEqual([
      ["local", 16], ["international", 1],
    ]);
    expect(groups[1].partners[0].acronym).toBe("SMV");
    expect(groups.flatMap(group => group.partners)).toHaveLength(partners.length);
    for (const partner of partners) {
      expect(groups.flatMap(group => group.partners).filter(item => item === partner)).toHaveLength(1);
    }
  });

  test("a third category supplies its own heading, description and position", () => {
    const categories = [
      { id: "research", heading: "Research Collaborations", description: "Research partners" },
      ...partnerCategories,
    ];
    const records = [...partners, { ...partners[0], categoryId: "research" }];
    const groups = groupPartners(categories, records);
    expect(groups.map(group => group.id)).toEqual(["research", "local", "international"]);
    expect(groups[0].heading).toBe("Research Collaborations");
    expect(groups[0].description).toBe("Research partners");
    expect(groups[0].partners).toEqual([records.at(-1)!]);
    expect(partners).toHaveLength(17);
    expect(partnerCategories).toHaveLength(2);
  });

  test("hides empty categories and supports an entirely empty catalog", () => {
    const groups = groupPartners(partnerCategories, partners.filter(partner => partner.categoryId === "local"));
    expect(groups.map(group => group.id)).toEqual(["local"]);
    expect(groupPartners(partnerCategories, [])).toEqual([]);
    expect(groupPartners([], [])).toEqual([]);
  });

  test("rejects missing or unknown categories instead of defaulting to Local", () => {
    for (const categoryId of ["", "unknown", "constructor", "__proto__"]) {
      expect(() => groupPartners(partnerCategories, [{ categoryId }])).toThrow("Unknown partner category");
    }
  });

  test("rejects duplicate or blank category IDs and preserves partner ordering", () => {
    expect(() => groupPartners([partnerCategories[0], partnerCategories[0]], [])).toThrow("duplicate");
    expect(() => groupPartners([{ id: " ", heading: "Invalid" }], [])).toThrow("Invalid");
    const local = partners.filter(partner => partner.categoryId === "local");
    expect(groupPartners(partnerCategories, partners)[0].partners).toEqual(local);
  });
});
