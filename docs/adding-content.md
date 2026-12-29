# Adding content

Everything you would normally add or change is in `src/content/` and `src/lib/i18n/`. You do not need to touch any other code.

Keep `npm run dev` running to see your changes as you save. Before you commit, run `npm run build`: it stops and names the file if a translation is missing, a member does not exist or a colour is wrong.

| I want to | Go to |
|---|---|
| [Add a project](#add-a-project) | `src/content/projects/` |
| [Write a post](#write-a-post) | `src/content/posts/` |
| [Add or edit a member](#add-or-edit-a-member) | `src/content/members.ts` |
| [Change the About page](#change-the-about-page) | `about` in `src/lib/i18n/en.ts` and `es.ts` |
| [Choose what the home page shows](#choose-what-the-home-page-shows) | `src/content/home.ts` |
| [Change other texts](#change-other-texts) | `src/lib/i18n/en.ts` and `es.ts` |
| Change colours, fonts or spacing | the top of `src/app.css` |

**The quickest way is to copy an example folder** and change it: `src/content/projects/example-with-website/` or `src/content/posts/example-post/`. They use everything described below.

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
	"members": ["pablo", "patas"],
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
| `website` | no | Address of the project's own website. Adds the "Visit its website" button |
| `links` | no | Other links, shown at the side of the project's page |
| `tags` | no | Not shown anywhere yet |

`en.md`, and the same in Spanish in `es.md`:

```md
---
title: My project
summary: One or two sentences. They show when the project is opened in the list.
---

The full text, for the project's own page ("Read more").
```

**Photo:** ideally 2560 px wide; [the site makes the lighter copies](#photos-what-the-site-does-for-you). It is shown as a wide band, so keep the subject near the middle. It also opens the project's own page. Its colours do not matter, because it is shown in the single colour you choose; photos inside the text keep theirs. Without a photo, only the colour shows.

**To remove a project,** delete its folder.

## Write a post

The same idea, in `src/content/posts/<address>/`, with `meta.json`, `en.md` and `es.md`. There is no main photo.

```json
{
	"date": "2026-12-31",
	"author": "pablo"
}
```

The blog page groups posts by month, newest first, and shows the summary under each title. The three newest posts also show on the home page.

### What you can use in the text

This works in posts and in project pages:

```md
## A heading

**Bold**, _italic_, [a link](https://example.com) and `code`.

- A list

![Description of the image](./picture.webp)
```

Each `##` heading of a post becomes an entry of the contents list at its side, when there are at least two. Smaller headings, with `###`, do not. The reading time is calculated from the number of words.

Put images in the same folder as the text, and start their path with `./`. Always describe them, for people who cannot see them.

For italics use `_`, because here a single `*` gives bold.

Outside of code, the characters `{`, `}` and `<` have a special meaning. To show one, write it between backticks.

If a title or summary contains a colon followed by a space, put it in quotes: `title: "PIBI: the beginning"`.

## Add or edit a member

Members are in `src/content/members.ts`. Each one looks like this:

```ts
{
	id: 'ana',
	name: 'Ana',
	role: { en: 'Developer', es: 'Desarrolladora' },
	bio: { en: 'A short introduction.', es: 'Una breve presentación.' },
	links: [{ label: 'GitHub', url: 'https://github.com/example' }]
}
```

The names appear in the sentence of the About page, in this order, with commas and "and" added for you. The role, introduction and links show when a visitor points at a name or taps it. First names work best, because the sentence is very large.

Projects and posts refer to members by `id`. If you change one, change it in every `meta.json` too; the build tells you which ones are left.

## Change the About page

Its texts are in `about`, in both `src/lib/i18n/en.ts` and `es.ts`.

**The sentence** is `about.sentence`, a list of pieces that are joined together:

| Piece | What it is |
|---|---|
| `'PIBI is '` | Plain text. Mind the spaces at the ends |
| `{ members: true }` | The names of all the members |
| `{ text: 'a Minecraft server', to: 'projects/minecraft-server' }` | A coloured word that links to a project, using its folder name. Shows the project's summary |
| `{ text: 'write about it', to: 'blog' }` | Links to the blog. `to: 'contact'` leads to the contact question |

The colours are given in turn. Keep the sentence short, so that it fits on one screen.

**The questions** are in `about.questions`. Email addresses in the answers become links. To add one, copy another and give it a new `id`, the same in both languages. Do not change the `id` of `contact`, because other pages link to it.

## Choose what the home page shows

The slideshow is the list in `src/content/home.ts`. Each line shows a project or a post, by the name of its folder, in this order:

```ts
export const highlights: Highlight[] = [
	{ show: 'projects/minecraft-server' },
	{ show: 'blog/my-post', photo: 'party.jpg', color: 'red' }
];
```

- **Add, remove or reorder** slides by editing the lines. Three to five is a good number.
- **The title, the summary and the links** come from the project or post, in both languages. The "Visit its website" button appears if the project has a `website`.
- **Projects** use their own photo and colour. **Posts** have no photo, so put one in `src/lib/assets/home/` and name it here, with a `color`: `blue`, `red`, `green` or `pink`. Without a photo, the slide is a plain colour.
- `photo` and `color` also work for a project, to show something different from its page.

Below the slideshow, "Projects" and "Latest posts" always show the three newest ones.

## Photos: what the site does for you

Use the original photo, straight from the camera or phone, in JPG, PNG or WebP. Around 2560 px wide is ideal for home and project photos. The build makes lighter copies in several sizes, and each device downloads the one it needs. The first build after adding photos takes longer.

In the text of posts and projects, photos are treated the same way. GIFs are left as they are, so they keep moving, and so are SVGs. Long GIFs are very heavy, so keep them short.

The repository keeps the originals, so avoid files over about 5 MB.

## Images for shared links

When someone shares a page, for example on WhatsApp or Discord, an image with its title appears. The build draws it: projects use their photo and colour, posts use blue, and the other pages use the first slide of the home page with the `tagline`. There is nothing to add. Very long titles come out smaller, so short ones look best.

To see one while `npm run dev` is running, open `/previews/en/projects/my-project.jpg` or `/previews/en/blog/my-post.jpg`.

## Change other texts

`src/lib/i18n/en.ts` and `es.ts` have the same structure. Change both.

| Text | Where |
|---|---|
| Sentences above the projects and the blog | `projectsIntro` and `blogIntro` |
| 404 page and its game | `error` |
| Short description for search engines | `tagline` |
