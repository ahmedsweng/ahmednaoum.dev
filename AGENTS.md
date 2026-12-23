<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## This project

A personal portfolio. `README.md` says how to run it, `ARCHITECTURE.md` how it is built.

- Check before finishing: `pnpm format && pnpm lint && pnpm typecheck && pnpm test && pnpm check:arch && pnpm build`.
- Imports go one way: app → screens → layout and modules → features → components/ui → lib. Import a module or feature from its index.
- This repository is public. Describe employer work at CV level only: no revenue, usage numbers, internal tool names, colleague names or chat links.
- `VERCEL_ANALYTICS_TOKEN` is server only. Never prefix it with `NEXT_PUBLIC_` or commit it.
- Headings use `page-title`, `section-title` or `item-title`, and colours come from `styles/tokens.css`.
- Check visual changes in both themes, on a phone and on a desktop, and with reduced motion.
- Delete what a change leaves unused.
