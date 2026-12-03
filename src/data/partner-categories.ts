export interface PartnerCategory {
  id: string;
  heading: string;
  description?: string;
}

/** Array order determines section order. Add categories here, not in the UI. */
export const partnerCategories = [
  { id: "local", heading: "Local" },
  { id: "international", heading: "International" },
] as const satisfies readonly PartnerCategory[];

export interface PartnerGroup<T> extends PartnerCategory {
  partners: T[];
}

/** Validate ownership before hiding empty categories; never silently reclassify. */
export function groupPartners<T extends { categoryId: string }>(
  categories: readonly PartnerCategory[],
  partners: readonly T[],
): PartnerGroup<T>[] {
  const groups = new Map<string, PartnerGroup<T>>();
  for (const category of categories) {
    if (!category.id.trim() || groups.has(category.id)) {
      throw new Error(`Invalid or duplicate partner category: ${category.id}`);
    }
    groups.set(category.id, { ...category, partners: [] });
  }
  for (const partner of partners) {
    const group = groups.get(partner.categoryId);
    if (!group) throw new Error(`Unknown partner category: ${partner.categoryId}`);
    group.partners.push(partner);
  }
  return [...groups.values()].filter(group => group.partners.length > 0);
}
