# PIBI site

Website for **PIBI**, a small group of university friends who build things together, such as the university Minecraft server. It presents our work and the people behind it, in Spanish and English.

**Status:** working skeleton with placeholder content. The design has not started.

## Docs

- [Brief](docs/brief.md): what the site is, who it is for, and its structure
- [Roadmap](docs/roadmap.md): the steps and where we are
- [Decisions](docs/decisions.md): what is settled, and what is still open

## Development

Needs Node 22.17 or newer.

```sh
npm install
npm run dev      # local site with live reload
npm run check    # type check
npm run build    # static site in build/
```

## Where things are

| Path | What |
|---|---|
| `src/content/` | Projects, posts, members and home page photos |
| `src/lib/i18n/` | Interface texts in each language |
| `src/app.css` | Colours, fonts and spacing |
| `src/lib/assets/logo.png` | Logo (currently a screenshot, not shown anywhere yet) |
| `src/lib/components/` | Reusable pieces such as cards |
| `src/routes/` | Pages |

## Adding content

**Post:** create `src/content/posts/<slug>/` with `meta.json` (date, author, tags), `en.md` and `es.md`. The slug becomes the URL. Copy an existing folder to start.

**Project:** the same, in `src/content/projects/<slug>/`. `featured: true` shows it on the home page.

**Member:** edit `src/content/members.ts`. Posts and projects refer to members by `id`.

**Home page:** photos and their colours are in `src/content/home.ts`. The phrase and the texts below it are under `home` in `src/lib/i18n/en.ts` and `es.ts`.

Each `.md` file starts with a `title` and a `summary`. The Markdown can also use Svelte components. All `meta.json` fields are described in `src/lib/types.ts`. The build stops with a clear message if a translation is missing or a member does not exist.

## Deploying

Run `npm run build` and serve `build/` with any web server, using `404.html` as the not-found page.
