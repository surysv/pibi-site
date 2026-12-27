# PIBI site

Website for **PIBI**, a small group of university friends who build things together, such as the university Minecraft server. It presents our work and the people behind it, in Spanish and English.

**Status:** in progress. The home and projects pages are designed; the content is still placeholder.

## Docs

- [Adding content](docs/adding-content.md): how to add projects, posts, members and photos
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

See the step-by-step guide: [docs/adding-content.md](docs/adding-content.md).

## Deploying

Run `npm run build` and serve `build/` with any web server, using `404.html` as the not-found page.
