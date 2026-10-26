# Typography tokens

Font sizes live in `src/styles/typography.css`, imported by `src/app.css`. Tailwind's `@theme` creates the corresponding `text-*` utilities.

The site uses a 1rem body/navigation baseline (16px with the usual browser root size). This is a project convention, not a mandatory web standard. The root font size is left untouched so user font preferences can affect the scale.

## Shared scale

| Utility | Token value | Default size | Intended use |
| --- | --- | --- | --- |
| `text-caption` | 0.75rem | 12px | Metadata, counts, small annotations |
| `text-label` | 0.875rem | 14px | Labels, supporting UI text |
| `text-body` | 1rem | 16px | Body text, controls, buttons |
| `text-body-lg` | 1.125rem | 18px | Introductory/emphasized copy |
| `text-title-sm` | 1.25rem | 20px | Small fixed headings |
| `text-title` | 1.5rem | 24px | Fixed headings |
| `text-title-lg` | 1.75rem | 28px | Large fixed headings |

`--text-nav` references `--text-body`; `--text-subnav` references `--text-nav`. Main navigation and public subnavigation therefore share the body baseline. Change `--text-body` to adjust this shared baseline, or override `--text-nav` if navigation needs an independent size. Existing Tailwind `text-xs`, `text-sm`, and `text-base` reference caption, label, and body respectively, retaining their Tailwind line-height defaults.

```tsx
<a class="text-nav font-semibold">Academic</a>
<h1 class="text-heading-page font-extrabold">Faculty & School</h1>
<p class="text-body leading-body">Program information</p>
```

## Responsive headings

| Utility | Minimum–maximum at a 16px root |
| --- | --- |
| `text-heading-compact` | 20–28px |
| `text-heading-list` | 24–28px |
| `text-heading-section`, `text-heading-notice` | 24–32px |
| `text-heading-error`, `text-heading-article` | 24–36px |
| `text-heading-page`, `text-stat` | 28–40px |
| `text-hero` | 32–56px |
| `text-error-code` | 64–112px |

Fluid tokens use rem bounds and a rem-plus-viewport preferred value. They scale between viewport sizes while incorporating the root font size.

## Migration and maintenance

The original 18 pixel sizes were consolidated: 10–12px → caption; 12.5–13.5px → label; 14–16.5px → body; 17–18px → body-lg; 19px → title-sm; 22px → title; 26px → title-lg. The previous 16.5px navigation is now 1rem (normally 16px). This intentionally increases smaller body text and removes fractional pixel sizes.

- Use semantic utilities rather than `text-size-*`, inline font sizes, or arbitrary pixel/clamp classes.
- Choose a role based on the content; use caption only for secondary text and body for normal reading text.
- Font families, weights, tracking, and existing explicit line heights remain separate.
- The preserved portal components also use this scale; admission remains paused. Reference HTML remains untouched.
- Run `bun run build`, check affected desktop/mobile layouts, and record changes in `docs/change-log.md`.
