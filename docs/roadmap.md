# Roadmap

Small steps, each leaving a working site. Check in between steps.

- [x] **0. Planning:** agree on the idea and answer the open questions in [decisions.md](decisions.md)
- [x] **1. Foundation:** git, SvelteKit, static build, one nearly unstyled page
- [x] **2. Skeleton:** nav, footer, all routes with placeholder content, simple language selector
- [ ] **3. Design direction (ongoing):** review examples; settle type, colour, spacing and mood
  - [x] Top bar, first version
  - [x] Bottom bar, first version
- [ ] **4. Home page design (current):** photo carousel inspired by Patreon's home page; iterate until it feels right; it sets the style for the rest
  - [x] First version in the site, with placeholder photos and texts
  - [x] Second version: slideshow of projects and posts
- [ ] **5. Content (started):** real projects, posts and members (written by the user), with their pages designed; member profile pages with CV
  - [x] Projects page, first version
  - [x] Blog page, first version
  - [x] About page, first version; it replaces Members
  - [x] Design of the project and post pages
- [ ] **6. Ready for launch**, in this order:
  - [x] 404 page with a small game
  - [x] Font included in the site
  - [x] Push the code to GitHub and turn on Pages (steps in [publishing.md](publishing.md))
  - [x] Design of the project and post pages (same item as in step 5)
  - [x] Image optimization: smaller copies for phones, and sizes known in advance so that text does not jump
  - [x] Link previews: an image and a title when someone shares a page
  - [x] Search engines: sitemap, and tags that connect the English and Spanish versions of each page
  - [x] Buy the domain, `pibi.dev`
  - [x] Set the domain in the repository (steps in [publishing.md](publishing.md))
  - [ ] Test a shared link
  - [x] Photos that feel faster: a tiny blurred copy inside the page while the real one loads, and the next photo loaded first
  - [x] Loading screen at `/`, with the logo, while the visitor is sent to their language
  - [ ] Make "GitHub" in the bottom bar a link
  - [x] Automatic publishing on GitHub Pages, prepared
  - [ ] Check the published site: HTTPS, status 404 on missing pages, links
  - [ ] Test in Firefox, Safari and real phones, and with a screen reader; the negative effect is the riskiest part
  - [ ] Real content instead of placeholders (written by the user): projects, posts, roles and introductions of the members, home photos, address of the Minecraft server's website, then set `listed` to `true` in `src/lib/site.ts`
- [ ] **7. Soon after launch:**
  - [x] Automatic type check and build on every push
  - [ ] A few automatic browser tests
  - [x] Icons for browser tabs and phone home screens
  - [ ] Make the 404 page work without JavaScript
  - [ ] Something about us on the home page, under the slideshow (see the ideas below)
- [ ] **8. Extras and future projects:** shared leaderboard for the 404 game (needs a server), "beat my score" links, live Minecraft server status, RSS, private visitor statistics, a licence for the code, hiding unfinished posts, dark mode

Teamwork basics, such as a contributing guide and automatic checks, get added when others join.

## Ideas: something about us on the home page

There was a short text here ("Great question. We don't know either. PIBI."), removed until we decide. Options:

- A clear sentence, with the joke under it: "Three friends from the University of Oviedo who build things. Little sleep and pure enthusiasm." / "Tres amigos de la Universidad de Oviedo que construyen cosas. Poco sueño y muchas ganas."
- How it started: "It started with a Minecraft server. It got out of hand."
- The old mission as a joke: "To catalyze the exponential transformation of the global ecosystem through disruptive, human-centric, AI-ready solutions. In other words, building stuff we like."
- A made-up dictionary definition of PIBI
- An honest list of what we do and do not do
- The names of the three members in large letters, each with a role
- PIBI in numbers, with real ones
- What we are working on now, in one line
- The address of the Minecraft server, with a button to copy it
- The logo, large, next to a sentence
