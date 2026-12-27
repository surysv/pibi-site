# Publishing

Every push to `main` checks the site, builds it and publishes it on GitHub Pages. The steps are in `.github/workflows/publish.yml`. Pull requests are checked, but not published.

The address is not written in the code: GitHub gives it to the build, taken from the settings of the repository. `pibi.dev` in `vite.config.ts` is only the default for builds on your own computer.

## First time

1. Create the public repository and push the code.
2. On GitHub, in the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. **Actions → Publish → Run workflow**. The run started by the first push fails at publishing if Pages was still off; that is expected.

The site appears at `https://surysv.github.io/pibi-site/`.

## Show the site in search engines

While the texts are placeholders, every page asks search engines not to list it. Once the real content is in, change `listed` to `true` in `src/lib/site.ts` and push.

## Connect the domain

Nothing changes in the code. Do it in this order, so that nobody else can claim the domain on GitHub in between:

1. **Verify the domain.** In the settings of your GitHub account (not the repository): **Pages → Add a domain**. GitHub shows a TXT record; add it where you bought the domain, wait, and press **Verify**. Keep that record forever.
2. **Tell the repository.** **Settings → Pages → Custom domain**: write `pibi.dev` and save.
3. **Point the domain to GitHub**, where you bought it. Delete any record that was already there for `@` or `www`, and add:

   | Type | Name | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `surysv.github.io` |

4. **Publish again:** **Actions → Publish → Run workflow**. The build has to learn the new address; until then the site looks broken.
5. **Settings → Pages → Enforce HTTPS**, when GitHub allows it. Both this and the records can take up to 24 hours. `.dev` addresses only open with HTTPS, so the site does not load until the certificate is ready.

If the domain is not `pibi.dev`, also change the default in `vite.config.ts`.

These values come from [GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site); check them there if something does not work.

## Another server

Run `npm run build` and serve `build/` with any web server, using `404.html` as the not-found page. If the address is not `https://pibi.dev`, set it when building: `SITE_ORIGIN=https://example.com npm run build`, plus `SITE_BASE=/folder` if the site is inside a folder.
