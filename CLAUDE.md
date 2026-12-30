# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

Everything about the project itself goes in `AGENTS.md`, so other agents read it too. This file is only for what is specific to Claude Code.

## Claude Code

- Start `pnpm dev` as a background task and leave it running while the user is looking at the site. Playwright reuses it.
- For visual changes, take a screenshot with Playwright at 360px and 1440px wide, in light and dark mode, and look at it before calling the work done.
- The `shadcn-svelte` skill uses `$lib` in its examples; here that is `#lib`. Only `button`, `input` and `textarea` are installed, so add a component before using it.
