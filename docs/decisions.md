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
| Hosted on GitHub Pages for now, from a public repository; the user's own server may come later | User's choice; free and simple |
| Language in the URL (`/en/`, `/es/`); `/` redirects by saved choice, then browser language, then English | Every page can be linked in either language |
| Every post and project needs both languages, or the build fails | Content is translated by hand; this catches forgotten ones |
| Shared facts in `meta.json`, text in `en.md` and `es.md` | Dates, members and links cannot drift between languages |
| mdsvex for Markdown | Posts can include Svelte components later |
| Colours sampled from the logo screenshot | They match the original logo (`src/lib/assets/logo.webp`) |
| The whole logo appears on the About page (`logo-trimmed.webp`), standing on a line; the top bar keeps the name as text | In the bar it was too small, and its head has the same blue. Several versions were tried and discarded |
| The site icon is the head with headphones, cut from the logo | The whole logo cannot be read at the size of a browser tab |
| Top bar is solid logo blue (`--bar` in `src/app.css`) | Provisional; the user expects to change it |
| Hovered and current menu items are selected letter by letter, with a cursor (`SelectText.svelte`) | Carries the logo's idea. Chosen from six drafts, for now. The strip is only as tall as the text: filling the whole bar hid the effect, because the original and the negative must be visible together |
| Bottom bar matches the top bar and links to About, Contact and GitHub | Contact is one of the questions of the About page |
| The bottom bar of every page says that the site was vibecoded | The user's choice; honest, and a small joke |
| Home page opens with a slideshow of chosen projects and posts (`Highlights.svelte`), and scrolls like any other page | Replaces the large phrase whose selection grew into the white page: showing the work is more useful |
| What the slideshow shows is a list in `src/content/home.ts`; texts and photos come from each project or post | Easy to change, and nothing is written twice |
| No mission, vision or text about us on the home page for now | The user's choice; simpler. Ideas for later are in the [roadmap](roadmap.md) |
| Each photo is shown in one brand colour, set in its `meta.json` or in `src/content/home.ts` | Gives the logo's exact colour pairs and makes unrelated photos look like a set |
| Contents list with a yellow marker that slides between sections (`Contents.svelte`) | High contrast and simple, with some movement |
| The visitor changes the photos: click, swipe or keyboard | Provisional; nobody loses a photo halfway through |
| No page transitions | A page-tall cursor typing over the page was tested and rejected |
| Projects open in place as wide photos (`ProjectRows.svelte`) | Chosen from two rounds of drafts |
| Every project keeps a page here, and gets a button to its own website if it has one | Provisional; the page tells recruiters what we did, whatever the other website is about |
| Photos go from edge to edge, text stays in a column | Keeps the home and projects pages consistent on large monitors |
| Blog posts are grouped by month (`blog/+page.svelte`) | Chosen from six drafts |
| No Members page and no members on the home page: they are part of About | A page only with faces is too much for a small group that is not public |
| About is one large sentence with coloured words, then questions (`about/+page.svelte`, `Questions.svelte`) | Chosen from seven drafts; the group is introduced in one screen, and the details are there for whoever wants them |
| Noto Sans, included in the site (`src/lib/assets/fonts/`) | It is the font the design was made with; before, each device showed its own. Open licence, 45 KB |
| 404 page: "We have not built this page yet", with a small tower game beside it (`Tower.svelte`) | Chosen from six drafts. The message is the main thing, so the game stays small. The best score is kept in the visitor's browser |
| Project pages open with the project's photo and its title selected | Chosen from six drafts; feels like the row of the list growing into a page |
| Post pages have the contents list and the facts at the side | Chosen from the same drafts; matches the blog page and helps with long texts |
| Reading time is calculated at build time, at 200 words per minute (`src/lib/server/content.ts`) | Nothing to fill in by hand |
| `@sveltejs/enhanced-img` makes the copies of each photo at build time (`vite.config.ts`, `content.ts`, `TintedPhoto.svelte`) | People only add one good photo; made by the Svelte team and supported by mdsvex. Four widths for large photos, two for photos in texts, in AVIF and WebP |
| GitHub gives the site's address to the build; `https://pibi.dev` in `vite.config.ts` is only the default | Connecting the domain needs no change in the code; shared links, sitemap and robots file all use it |
| Pages ask search engines not to list them (`listed` in `src/lib/site.ts`) | Until real content replaces the placeholders |
| Images for shared links are drawn at build time (`src/lib/server/preview.ts`) with `sharp`, in the look of the site | Nothing to design by hand for each project or post. They use their own copy of the font, so they come out the same on any computer |
| A blurred copy of each photo, 24 px wide, is inside the page (`TintedPhoto.svelte`), and home photos load one by one | The photo seems to be there from the start, and the next one is ready sooner |
| `/` is a loading screen: the logo is uncovered while the home page is fetched, then the camera flies through the gap between the I and the B into the site (`src/lib/loading.ts`, `LoadingScreen.svelte`) | Chosen from fourteen drafts. Before, visitors saw a white page with bare links. It plays only when arriving at `/`, takes under a second, and is skipped for people who prefer less movement. Without JavaScript the language links are there |
| Small styles go inside every page (`inlineStyleThreshold` in `vite.config.ts`) | The loading screen appears without waiting for other files |

## Open

- Visual direction: mood, typography, layout
- An SVG of the logo would stay sharp at any size; the current file is 1280 × 720 pixels
- Home page: which projects and posts to show; whether the slides also change by themselves
- About page: what the name means, and the members' roles and introductions
- Address of the Minecraft server's website
- Member photos or avatars
- GitHub address for the bottom bar

## Deferred

- Recruiting new members
- Member profiles with CV
- Polished language selector
