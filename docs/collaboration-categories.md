# Category-driven collaboration sections

The collaboration page keeps its main “Collaboration” title and generates partner section headings from category data. Nonempty categories appear together; this is not a tabs/filter interface.

## Current mock-backed architecture

1. `src/data/partner-categories.ts` defines ordered records with an `id`, `heading`, and optional `description`. IDs are strings at the data boundary so an API can add categories without updating a TypeScript union.
2. `src/data/partners.ts` holds current mock records. Each partner has a `categoryId`; the existing 16 Local / 1 International split is preserved.
3. `src/lib/partner-catalog.ts` owns the source boundary. `loadPartnerCatalog()` currently reads mock data, validates the envelope with Zod, then checks unique categories and partner references.
4. The same module exposes `createPartnerCatalogHttpSource()`, which requests JSON from a configured endpoint and checks response status. It is prepared for an API but is not selected while the API is unavailable.
5. `PartnerWall` loads through a Solid resource and displays loading/unavailable states. `PartnerGrid` renders the resulting data-driven groups. The homepage still passes its existing flat mock list to the grid.

## Add or reorder categories while mock backed

Add an entry to `partnerCategories`, such as `{ id: "research", heading: "Research Collaborations" }`, and assign the same `categoryId` to the matching partner records. Move the entry to change section order or edit its heading to change copy. Empty categories are hidden. Unknown category references and duplicate or blank IDs throw instead of silently misclassifying data.

## Proposed API contract

Use a single response envelope so category order and partner ownership come from a consistent catalog snapshot. Proposed endpoint: `GET /api/collaboration/catalog`. See the [API integration guide](api-integration.md) for the source boundary, configuration, and security posture.

```json
{
  "categories": [
    { "id": "local", "heading": "Local", "description": "Optional section copy" }
  ],
  "partners": [
    {
      "categoryId": "local",
      "acronym": "IAC",
      "name": "Partner institution",
      "url": "https://example.org/",
      "image": "/iucs-logos/partner.jpg",
      "external": true
    }
  ]
}
```

The current schema requires nonempty category IDs and headings; partner category IDs, acronyms, names, valid absolute HTTP(S) URLs, and image references are also required. Images may use same-origin paths or HTTP(S) URLs. Category descriptions and the `external` flag are optional. Duplicate category IDs and partner references without a matching category fail validation. The API should return public image paths or URLs; private assets would need an explicit authenticated delivery plan.

## API migration steps

1. Agree on the response, data ownership/editing workflow, cache policy, error behavior, and whether the endpoint is same-origin.
2. Implement or connect the endpoint. Keep API credentials server-side if it needs secrets; public partner data should not need credentials embedded in the client.
3. Configure the API endpoint through deployment environment configuration.
4. Select `createPartnerCatalogHttpSource` inside `src/lib/partner-catalog.ts`; keep the shared runtime validation and grouping boundary.
5. Decide whether the homepage partner preview remains mock backed or uses the same API with a smaller selection.
6. Verify loading, HTTP/network errors, malformed responses, empty categories, image loading, and desktop/mobile rendering. Update this guide and the change log.

Categories are currently managed in source data, not through a backend or admin UI. Admission and the HTML reference directory are unaffected.

## Verification

Run `bun test src/data/partner-categories.test.ts src/lib/partner-catalog.test.ts` and `bun run build`. Browser checks should cover the collaboration page's grouped sections and the homepage's ungrouped preview.
