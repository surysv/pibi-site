# PIBI site

Website for **PIBI**, a small group of university friends who build things together, such as the university Minecraft server. It presents our work and the people behind it, in Spanish and English.

**Status:** in progress. The home, projects, blog and About pages are designed; the content is still placeholder.

## Docs

- [Adding content](docs/adding-content.md): how to add projects, posts, members and photos
- [Publishing](docs/publishing.md): GitHub Pages, the domain, and search engines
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
| `src/content/` | Projects, posts, members and what the home page shows |
| `src/lib/i18n/` | Interface texts in each language |
| `src/app.css` | Colours, fonts and spacing |
| `src/lib/assets/logo.webp` | Logo. `icon.png` (browser tabs) and `icon-phone.png` (phone home screens) are cut from it; `logo-trimmed.webp`, without the empty space around it, is the one on the About page |
| `src/lib/components/` | Reusable pieces |
| `src/routes/` | Pages |
| `.github/workflows/` | Checks and publishes the site on every push |

## Adding content

See the step-by-step guide: [docs/adding-content.md](docs/adding-content.md).

## Deploying

Every push to `main` publishes the site on GitHub Pages. How it works, and how to connect the domain: [docs/publishing.md](docs/publishing.md).
