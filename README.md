# Portfolio

My personal site, live at [dkorver.nl](https://dkorver.nl). In Dutch, with an English version under `/en`.

Built with [SvelteKit](https://svelte.dev/docs/kit), [Tailwind CSS](https://tailwindcss.com/) and [shadcn-svelte](https://shadcn-svelte.com/), translated with [Paraglide](https://inlang.com/m/gerre34r/library-inlang-paraglideJs) and running on [Cloudflare Workers](https://developers.cloudflare.com/workers/).

## Getting started

You need Node.js 22.19 or newer and [pnpm](https://pnpm.io/).

```bash
git clone https://github.com/Damianko135/portfolio-svelte.git
cd portfolio-svelte
pnpm install
pnpm dev
```

The site is then at `http://localhost:5173`.

To send mail with the contact form, copy `.env.example` to `.env` and fill in a [Resend](https://resend.com) key. Without a key the form says it is temporarily unavailable.

## Commands

```bash
pnpm dev          # development server
pnpm preview      # production build, run locally with Wrangler
pnpm check        # type check
pnpm eslint       # lint
pnpm format       # format everything with Prettier
pnpm playwright   # install the test browsers, once
pnpm test         # Playwright tests
```

## Changing the content

| What            | Where                                                       |
| --------------- | ----------------------------------------------------------- |
| Texts           | `messages/nl.json` and `messages/en.json`                   |
| Projects        | `src/lib/work.ts`                                           |
| Timeline        | `branches` and `commits` in `src/routes/about/+page.svelte` |
| Blog posts      | `src/lib/blog/` and `src/routes/blog/`                      |
| Network drawing | `scripts/diagram.mjs`, then `node scripts/diagram.mjs`      |
| Colours         | `src/app.css`                                               |

## Deployment

Cloudflare builds every push. `main` goes live, other branches get their own preview address. The Resend key is stored as a secret on the Worker: `pnpm exec wrangler secret put RESEND_API_KEY`.

How the code fits together is described in [AGENTS.md](AGENTS.md).

## License

This project is private and not licensed for public use.
