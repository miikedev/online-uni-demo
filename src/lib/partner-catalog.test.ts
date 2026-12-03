import { describe, expect, test } from "bun:test";
import { partnerCategories } from "~/data/partner-categories";
import { partners } from "~/data/partners";
import { createPartnerCatalogHttpSource, loadMockPartnerCatalog, loadPartnerCatalog } from "./partner-catalog";

describe("partner catalog source boundary", () => {
  test("the mock provider passes through the same runtime validation as an API", async () => {
    const catalog = await loadPartnerCatalog();
    expect(catalog.categories).toHaveLength(2);
    expect(catalog.partners).toHaveLength(17);
    expect(catalog.categories).toEqual(partnerCategories);
    expect(catalog.partners).toEqual(partners);
    expect(await loadPartnerCatalog(loadMockPartnerCatalog)).toEqual(catalog);
  });

  test("rejects malformed records and partner references the catalog has not declared", async () => {
    await expect(loadPartnerCatalog(async () => ({ categories: [], partners: [{ categoryId: "local" }] }))).rejects.toThrow();
    await expect(loadPartnerCatalog(async () => ({
      categories: [{ id: "local", heading: "Local" }],
      partners: [{ ...partners[0], categoryId: "unlisted" }],
    }))).rejects.toThrow("Unknown partner category");
    await expect(loadPartnerCatalog(async () => ({
      categories: [partnerCategories[0], partnerCategories[0]],
      partners: [],
    }))).rejects.toThrow("duplicate");
  });

  test("rejects executable URLs and protocol-relative image hosts from an API payload", async () => {
    for (const badRecord of [
      { ...partners[0], url: "javascript:alert(1)" },
      { ...partners[0], image: "//attacker.example/image.svg" },
      { ...partners[0], image: "javascript:alert(1)" },
    ]) {
      await expect(loadPartnerCatalog(async () => ({
        categories: partnerCategories,
        partners: [badRecord],
      }))).rejects.toThrow();
    }
  });

  test("HTTP adapter requests JSON and returns its parsed payload to the shared validator", async () => {
    let requestedUrl = "";
    let accept = "";
    const source = createPartnerCatalogHttpSource({
      endpoint: "https://api.example.test/collaboration/catalog",
      fetcher: async (input, init) => {
        requestedUrl = String(input);
        accept = new Headers(init?.headers).get("Accept") ?? "";
        return Response.json({ categories: partnerCategories, partners });
      },
    });
    expect(await loadPartnerCatalog(source)).toHaveProperty("partners", partners);
    expect(requestedUrl).toBe("https://api.example.test/collaboration/catalog");
    expect(accept).toBe("application/json");
  });

  test("HTTP adapter reports unavailable API responses", async () => {
    const source = createPartnerCatalogHttpSource({
      endpoint: "https://api.example.test/collaboration/catalog",
      fetcher: async () => new Response(null, { status: 503 }),
    });
    await expect(source()).rejects.toThrow("Partner catalog request failed (503)");
  });
});
