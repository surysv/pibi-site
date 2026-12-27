# Adding content

Everything you would normally add or change is in `src/content/` and `src/lib/i18n/`. You do not need to touch any other code.

Keep `npm run dev` running to see your changes as you save. Before you commit, run `npm run build`: it stops and names the file if a translation is missing, a member does not exist or a colour is wrong.

| I want to | Go to |
|---|---|
| [Add a project](#add-a-project) | `src/content/projects/` |
| [Write a post](#write-a-post) | `src/content/posts/` |
| [Add or edit a member](#add-or-edit-a-member) | `src/content/members.ts` |
| [Change the home page photos](#change-the-home-page-photos) | `src/content/home.ts` |
| [Change other texts](#change-other-texts) | `src/lib/i18n/en.ts` and `es.ts` |
| Change colours, fonts or spacing | the top of `src/app.css` |

## Add a project

1. Create a folder in `src/content/projects/`. Its name becomes the address, so use lowercase letters and hyphens: `my-project` gives `/en/projects/my-project/`.
2. Put these files in it:

```
my-project/
  meta.json     facts shared by both languages
  en.md         English text
  es.md         Spanish text
  photo.webp    main photo (.jpg and .png also work)
```

`meta.json`:

```json
{
	"date": "2026-12-31",
	"status": "active",
	"color": "green",
	"featured": true,
	"members": ["member-1", "member-2"],
	"website": "https://example.com",
	"links": [{ "label": "GitHub", "url": "https://github.com/example" }]
}
```

| Field | Needed | What it does |
|---|---|---|
| `date` | yes | Year-month-day. The newest project comes first and starts open |
| `status` | yes | `active`, `finished` or `paused` |
| `color` | yes | Colour of the photo: `blue`, `red`, `green` or `pink` |
| `members` | yes | Who built it, using the `id` of each one in `members.ts` |
| `featured` | no | `true` also shows it on the home page |
| `website` | no | Address of the project's own website. Adds the "Visit its website" button |
| `links` | no | Other links, shown on the project's page |
| `tags` | no | Not shown anywhere yet |

`en.md`, and the same in Spanish in `es.md`:

```md
---
title: My project
summary: One or two sentences. They show when the project is opened in the list.
---

The full text, for the project's own page ("Read more").
```

**Photo:** at least 1920 px wide. It is shown as a wide band, so keep the subject near the middle. Its colours do not matter, because it is shown in the single colour you choose. Without a photo, only the colour shows.

**To remove a project,** delete its folder.

## Write a post

The same idea, in `src/content/posts/<address>/`, with `meta.json`, `en.md` and `es.md`. There is no main photo.

```json
{
	"date": "2026-12-31",
	"author": "member-1"
}
```

The blog page groups posts by month, newest first, and shows the summary under each title. The three newest posts also show on the home page.

### What you can use in the text

This works in posts and in project pages:

```md
## A heading

**Bold**, *italic*, [a link](https://example.com) and `code`.

- A list

![Description of the image](./picture.webp)
```

Put images in the same folder as the text, and start their path with `./`. Always describe them, for people who cannot see them.

If a title or summary contains a colon followed by a space, put it in quotes: `title: "PIBI: the beginning"`.

## Add or edit a member

Members are in `src/content/members.ts`. The current ones are generated placeholders. Replace the whole list with this:

```ts
import type { Member } from '#lib/types.ts';

export const members: Member[] = [
	{
		id: 'ana',
		name: 'Ana Example',
		role: { en: 'Developer', es: 'Desarrolladora' },
		bio: { en: 'A short introduction.', es: 'Una breve presentación.' },
		links: [{ label: 'GitHub', url: 'https://github.com/example' }]
	}
];
```

Projects and posts refer to members by `id`. If you change one, change it in every `meta.json` too; the build tells you which ones are left.

## Change the home page photos

1. Put the photos in `src/lib/assets/home/`, at least 1920 px wide.
2. In `src/content/home.ts`, import each one and add it to the list with its colour:

```ts
import party from '#lib/assets/home/party.webp';

export const slides: Slide[] = [{ photo: party, color: 'blue' }];
```

They appear in this order. Five or six is a good number.

To make a photo lighter, convert it to WebP: `magick photo.jpg -resize 1920x -quality 72 photo.webp`.

## Change other texts

`src/lib/i18n/en.ts` and `es.ts` have the same structure. Change both.

| Text | Where |
|---|---|
| Large phrase on the home page | `home.phrase`, one entry per line |
| Who we are, mission and vision | `home.intro` |
| Sentences above the projects and the blog | `projectsIntro` and `blogIntro` |
| About page and contact | `about` |
| Short description for search engines | `tagline` |
