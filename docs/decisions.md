# Decisions

## Settled

| Decision | Reason |
|---|---|
| SvelteKit + TypeScript | Svelte is preferred, and it leaves room to grow |
| Static site, prerendered | Simple and cheap to host; no server needed for now |
| Content as Markdown files in the repo | Easy to write, no database, contributions go through git |
| Plain CSS with variables | Full design control and easy restyling |
| Spanish and English | Wanted from the start |
| Code hosted on GitHub | Teamwork is expected later |
| Site hosted on the user's own server | User's choice |
| Language in the URL (`/en/`, `/es/`); `/` redirects by saved choice, then browser language, then English | Every page can be linked in either language |
| Every post and project needs both languages, or the build fails | Content is translated by hand; this catches forgotten ones |
| Shared facts in `meta.json`, text in `en.md` and `es.md` | Dates, members and links cannot drift between languages |
| mdsvex for Markdown | Posts can include Svelte components later |
| Members are cards with an inactive "More about" link | CV profiles come later |
| Colours sampled from the logo screenshot | Provisional until the real logo arrives |

## Open

- Visual direction: mood, typography, layout, references
- Final logo file (SVG preferred); `logo_example.png` is a screenshot
- Domain
- Member photos or avatars
- Contact method
- Separate About page, or not

## Deferred

- Recruiting new members
- Polished language selector
