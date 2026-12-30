# AGENTS.md

Personal portfolio at https://dkorver.nl: SvelteKit 3, Svelte 5 (runes), Tailwind 4 and shadcn-svelte, running on Cloudflare Workers. Dutch is the base language, English lives under `/en`.

## Commands

Use pnpm (version pinned in `package.json`).

```bash
pnpm dev                 # http://localhost:5173, without the Cloudflare bindings
pnpm preview             # production build in wrangler dev, with the bindings
pnpm check               # type check
pnpm eslint              # lint only
pnpm lint                # careful: first runs Prettier with --write on the whole repo
pnpm build
pnpm playwright          # install the test browsers, once
pnpm test                # all Playwright tests; starts or reuses the dev server

pnpm exec playwright test tests/ui.spec.ts -g "theme toggle"                    # one test
BASE_URL=https://<preview-host> pnpm exec playwright test tests/ui.spec.ts      # against a deployed version
```

- The pre-commit hook runs lint-staged and `pnpm check`. There is no other CI than the Cloudflare build.
- `tests/example.spec.ts` visits playwright.dev, so it needs internet access.

## Deployment

Cloudflare Workers Builds builds every push. `main` goes live on dkorver.nl; other branches get `https://<branch>-portfolio-svelte.damiankorver.workers.dev`, with slashes in the branch name turned into dashes. A preview keeps serving the old version until its build is done, so check for something new on the page before testing it.

Deploying by hand is `pnpm run deploy`. Plain `pnpm deploy` is a different command, built into pnpm.

`RESEND_API_KEY` comes from `.env` locally and from a Worker secret in production. It is declared in `src/env.ts`. Without it the contact form shows a "temporarily unavailable" message.

## Architecture

**Languages.** Paraglide picks the language from the URL. `src/hooks.ts` reroutes `/en/...` to the same route files, and `src/hooks.server.ts` sets the language for the request. What follows from that:

- Texts live in `messages/nl.json` and `messages/en.json`; add every key to both. `src/lib/paraglide` is generated, never edit it.
- Call `m.some_key()` while rendering or inside a function, never at the top level of a `.ts` module: the Worker would keep the language of the first request. That is why the entries in `src/lib/work.ts` are functions.
- Wrap internal links in `localizeHref()`. Language links do a full page load, because pages read their texts once.
- Pages are not prerendered: a rerouted `/en/...` page cannot be served as a static file on Workers.

**Imports.** `#lib/...` (from `imports` in `package.json`), not `$lib`.

**Content.**

- `src/lib/work.ts` holds the projects shown on the home page and `/projects`.
- The timeline on `/about` is a git log drawn by `src/lib/GitTree.svelte` from the `branches` and `commits` in the page. Commits are listed newest first. The order of `branches` is the order of the lines, and `merges` ends a branch.
- A blog post has a Dutch and an English component in `src/lib/blog/<slug>/`, a route in `src/routes/blog/<slug>/` that picks one, `post_*` messages, and an entry in the hand-written list in `src/routes/blog/+page.svelte`. The `.post` styles in `src/app.css` format the text.
- The network drawings in `src/lib/diagrams` are output of `node scripts/diagram.mjs`. Change the script and run it again, not the SVG files.

**Styling.** Colours are CSS variables in `src/app.css`, with dark mode on `[data-mode='dark']`. An inline script in `src/app.html` sets the mode before the first paint and `src/lib/theme.svelte.ts` changes it. The full-height hero in `src/routes/+page.svelte` subtracts the header height, so a change in header height means changing that `calc()` too.

**Links.** Spread `newTab(href)` from `#lib/utils.js` on links that can point to another site. A test checks that exactly those open in a new tab.

**Contact form.** The action in `src/routes/contact/+page.server.ts` sends mail through Resend. When it returns a `field`, the page shows the error next to that field; other errors go in the box above the form. A valid submit with a key configured sends a real email, so mock the request in tests.

**Screenshots.** `src/routes/api/screenshot`, `src/lib/server` and `src/lib/data/projects.json` (R2 and Browser Rendering) are still there, but no page uses them any more.

## Texts on the site

- Short and personal, without extra explanation. It should sound like the owner talking, not like marketing or AI.
- Never make up personal facts, dates or project details. Ask the owner to confirm them.
- The internship company stays anonymous. No internal hostnames or real IP addresses; the drawing uses example addresses.
