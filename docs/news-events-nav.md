# News & Events Navigation

## Structure

Two-level navigation system for the News & Events section.

## Main Nav

- "News & Events" link in the top nav bar
- Sticky positioning with dark background
- Active state: white text

## Subnav Tabs

Three tabbed sections below main nav:

1. **Opening Ceremony** → `mnou-newsandevents-openingceremony.html`
2. **Announcements** → `mnou-newsandevents-announcement.html`
3. **News** → `mnou-newsandevents-news.html`

## Behavior

- Subnav sticks at `top:66px` (below main nav)
- Active tab: blue text + 2.5px blue bottom border
- Mobile: horizontal scroll for tabs
- Mobile menu: hamburger toggle for main nav

## Article Cards

### Opening Ceremony Page
- 2 articles with grid layout (thumbnail + text)
- Cards use `.acard` class with 260px thumbnail + 1fr text grid
- Tags: "Opening Ceremony"

### Announcements Page
- 3 articles, text-only cards (no thumbnails)
- Tags: "Academic", "Admission", "E-Library"
- Count badge: "announcements"

### News Page
- 3 articles, text-only cards (no thumbnails)
- Tags: "University", "Collaboration", "Student Life"
- Count badge: "articles"

## Related Files

- `mnou-newsandevents-openingceremony.html`
- `mnou-newsandevents-announcement.html`
- `mnou-newsandevents-news.html`
- `mnou-newsandevents-openingceremony-22.html` (article detail page)

---

## Dynamic Content Features

### 1. Article Cards (All Pages)
- Title (English + Myanmar)
- Date
- Tag/Category
- Excerpt
- Thumbnail (Opening Ceremony only)
- Link to detail page

### 2. Search/Filter
- Client-side search by `data-title` attribute
- Updates count badge dynamically
- Shows "no results" message when empty

### 3. Count Badge
- Displays total articles or filtered count
- Text varies: "articles" vs "announcements"

### 4. Page Header
- Breadcrumb navigation
- Page title and description

---

## Design Architecture for Dynamic Content

### Data Structure (JSON)
```json
{
  "category": "opening-ceremony",
  "articles": [
    {
      "id": "string",
      "title": { "en": "string", "my": "string" },
      "date": "YYYY-MM-DD",
      "tag": "string",
      "excerpt": "string",
      "thumbnail": "url | null",
      "detailUrl": "string"
    }
  ]
}
```

### Component Architecture
```
news-events/
├── data/
│   ├── opening-ceremony.json
│   ├── announcements.json
│   └── news.json
├── components/
│   ├── article-card.js
│   ├── search-filter.js
│   └── count-badge.js
└── templates/
    └── article-detail.html
```

### Implementation (SolidStart SSR)

#### Routes
```
src/routes/news-and-events/
├── index.tsx              (redirects to opening-ceremony)
├── opening-ceremony.tsx
├── announcements.tsx
└── news.tsx
```

#### Data Layer
```
src/data/news-events/
├── types.ts               (Article, NewsCategory interfaces)
├── index.ts               (exports, newsTabs config)
├── opening-ceremony.ts
├── announcements.ts
└── news.ts
```

#### Components
```
src/components/news-events/
├── ArticleCard.tsx         (individual card)
├── ArticleList.tsx         (list + search/filter)
└── NewsSubnav.tsx          (tab navigation)
```

### API-Ready Architecture
- Dummy data in `src/data/news-events/*.ts`
- To bind API: replace data imports with `server` functions
- Components stay unchanged, only data source changes
