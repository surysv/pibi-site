# Brief

## What it is

A site for PIBI (always in capitals; the letters do not stand for anything yet), a small group of university friends who build things together. It is part group portfolio or resume, part blog: a record of what we have done and a place to publish our work.

## Audience

Mainly recruiters, over time. A visitor should quickly understand what we built, who did what, and how to reach us.

PIBI is not admitting new members for now, so the site has no "join us" section. This may change once the site is up.

## Current content

- 3 members
- Several public projects over time; the Minecraft server is one of them, and it will have its own separate website that our project page leads to

The user writes all real content. Everything in the repo now is a placeholder. The project section must stay easy to extend.

## Planned structure

Page list proposed and accepted as a starting point. Details can change.

| Page | Purpose |
|---|---|
| Home | Who we are, featured work, latest posts |
| Projects | All projects |
| Project detail | What, why, who, stack, links, status |
| Blog and post | Devlogs, write-ups, announcements |
| About | Our story, the members and contact. CVs may be added later |

Projects come before the blog, because they stay relevant even when nobody has posted recently. Projects and members link to each other.

## Languages

Spanish and English, with a simple selector at first, to be refined later. English is the default when no supported language is detected. Posts are written and translated by hand.

## Look and feel

Still being decided, step by step. The design matters a lot to this project, and the user will provide examples. Fancier visuals and interactions come later; simple comes first.

What we know so far:

- **Colours** come from the logo for now: blue, yellow, red, green and pink, plus black and white.
- **The idea behind the logo:** the name is "selected", like text on a screen, and the selection turns the colours of the image behind it into their negative. This is exact: blue and yellow are each other's negative, and so are green and pink. We reuse this effect on the site, sparingly.
- **Top bar:** bold, solid colour, inspired by modern websites. Logo blue for now, very open to change.
- **Home page:** a carousel of 5 or 6 photos that fills almost the whole screen, with a large vision or mission phrase at the bottom. The user likes Patreon's home page (`examples/patreon.png`) as inspiration, but it must fit our own design line. The user will write the final text. After it comes a calm white section with text (about, mission or vision), as on large tech companies' home pages, to balance the strong colour. Rejected in drafts: photos cut into shapes, photo columns, and a selection box that follows the mouse. **Chosen direction: "growing selection"**: as the visitor scrolls, the selection behind the phrase grows over the photo until it becomes the white page. The white part has a table of contents. The growth must start from the selected words, never from a line that appears out of nowhere. There is no photo counter: the mouse cursor is a small arrow pointing left or right, depending on the side of the screen, and the next photo peeks in from the edge as the mouse gets near. Large arrow cursors were rejected for being in the way. Text and rows must not stretch too wide on large monitors.
- **Projects page:** a sentence, then rows that open in place: the row becomes a wide photo with its title selected. An open project must leave the closed ones in view on a normal monitor. No contents list and no giant page title.
- **Blog page:** a sentence, then posts grouped by month, with the contents list at the side.
- **Project page:** the wide photo with the title selected, as in the list, then the text, with the facts at the side. **Post page:** contents list and facts at the side of the text. Both share the same text style, keep the real colours of the photos inside the text, and end with a link to the next one.
- **About page:** replaces the Members page. PIBI is a small group and not a public one, so its members are only a part of the page, not the center of it. One very large sentence fills the first screen, without the bottom bar in view. Its names and links are coloured words: the underline grows smoothly into a highlight, and more about them shows below. Questions that open in place, one at a time, come after it.
- **404 page:** a joke first, that we have not built that page yet, and a small game to build something meanwhile. The leaderboard is "not coming soon".
- **Wide screens:** photos go from edge to edge, while text stays in a column that ends at the same place on every page.

## People

One person develops the site for now. More are expected to contribute later through GitHub.
