import { z } from "zod";
import { partnerCategories, groupPartners } from "~/data/partner-categories";
import { partners } from "~/data/partners";

const httpUrlSchema = z.string().url().refine(value => {
  const protocol = new URL(value).protocol;
  return protocol === "https:" || protocol === "http:";
}, "Must use HTTP or HTTPS");
const imageRefSchema = z.string().trim().min(1).refine(value =>
  (value.startsWith("/") && !value.startsWith("//")) || httpUrlSchema.safeParse(value).success,
  "Must be a same-origin path or HTTP(S) URL",
);

const categorySchema = z.object({
  id: z.string().trim().min(1),
  heading: z.string().trim().min(1),
  description: z.string().optional(),
});

const partnerSchema = z.object({
  categoryId: z.string().trim().min(1),
  acronym: z.string().trim().min(1),
  name: z.string().trim().min(1),
  url: httpUrlSchema,
  image: imageRefSchema,
  external: z.boolean().optional(),
});

/** Runtime-validated boundary shared by mock and future API responses. */
export const partnerCatalogSchema = z.object({
  categories: z.array(categorySchema),
  partners: z.array(partnerSchema),
});

export type PartnerCatalog = z.infer<typeof partnerCatalogSchema>;
export type PartnerCatalogSource = () => Promise<unknown>;

/** Local source keeps the feature mock driven until its API is available. */
export const loadMockPartnerCatalog: PartnerCatalogSource = async () => ({
  categories: partnerCategories,
  partners,
});

/** Parse and validate all source data before it reaches the UI. */
export async function loadPartnerCatalog(
  source: PartnerCatalogSource = loadMockPartnerCatalog,
): Promise<PartnerCatalog> {
  const catalog = partnerCatalogSchema.parse(await source());
  // Validate category references and duplicate IDs at the same boundary.
  groupPartners(catalog.categories, catalog.partners);
  return catalog;
}

export interface PartnerCatalogHttpOptions {
  endpoint: string;
  fetcher?: typeof fetch;
}

/** Ready for the future JSON API; intentionally not selected while using mocks. */
export function createPartnerCatalogHttpSource(
  options: PartnerCatalogHttpOptions,
): PartnerCatalogSource {
  const fetcher = options.fetcher ?? fetch;
  return async () => {
    const response = await fetcher(options.endpoint, {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      throw new Error(`Partner catalog request failed (${response.status})`);
    }
    return response.json() as Promise<unknown>;
  };
}

