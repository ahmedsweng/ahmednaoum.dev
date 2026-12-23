# Architecture

## Brand brief

- Tone: warm, precise, hands-on.
- One ink: line drawings, signature and links use the same accent.
- Portrait: the owner's artwork, traced into a line mask (`public/portrait-lines.png`) and pen paths (`modules/profile/portrait.ts`). The intro paints it on a canvas (`FaceCanvas`), one new bit of line per frame, so slow phones keep up; everywhere else it is a static SVG (`FaceDrawing`).
- Other drawings: `drawings.ts`.
- Entrance: the face draws full screen, moves into the hero, then the page reveals. Once per page load, skippable, off under `prefers-reduced-motion`.

### Colour tokens

| Token   | Light     | Dark      |
| ------- | --------- | --------- |
| paper   | `#E8E8E6` | `#141416` |
| surface | `#DBDBD9` | `#222226` |
| ink     | `#1D1A1B` | `#ECECEE` |
| muted   | `#4C4849` | `#ABABB1` |
| line    | `#C3C2C0` | `#37373D` |
| accent  | `#2440A8` | `#9DB0FF` |

## Type and spacing

- Inter: text. Instrument Serif: all headings. No handwritten notes or pill buttons. The background texture is pen flicks, not film grain. They are barely visible until the pointer passes (`features/pointer-light`).
- Controls are drawn, not boxed (`styles/ink.css`): buttons, underlines, selection loops and dividers. `features/ink-scrollbar` replaces the scrollbar for mouse users only.
- Heading classes: `page-title`, `section-title`, `item-title`. Use no others.
- `Section` owns the gap between bands and under titles; `PageHeader` owns the top of every page.

## Stack

Next.js (App Router), React, Tailwind 4, Content Collections with Zod, next-themes, Lenis, Vercel Web Analytics, Biome, Vitest and Testing Library. TypeScript in strict mode. Only the analytics page reads environment variables (`.env.example`).

## Structure

```
src/
  app/          thin route files, metadata, share cards (_og)
  screens/      one folder per page, with its sections
  modules/      profile, experience, projects, blog, contributions, analytics
  features/     thread, intro, motion, theme, smooth-scroll, pointer-light, ink-scrollbar, ink-effects
  components/   ui/ primitives, layout/ shell
  lib/          site constants and shared helpers
  styles/       tokens, globals, ink, effects, motion
content/        blog and project MDX
```

Imports go one way: app → screens → layout and modules → features → ui → lib. Modules and features are imported through their index file, and `pnpm check:arch` enforces it.

## Routes

| Route                             | Content                                                                          |
| --------------------------------- | -------------------------------------------------------------------------------- |
| `/`                               | One Line: hero, four projects, career route, GitHub year, off the clock, contact |
| `/projects`, `/projects/[slug]`   | list filtered by year; detail with role, timeline, links                         |
| `/blog`, `/blog/[slug]`           | posts, or a note that the first is being written                                 |
| `/resume`                         | the CV as a page (experience, stack, education) with a link to the PDF           |
| `/analytics`                      | public visitor numbers for the last 30 days                                      |
| `/design-system`, `/agent-skills` | linked from the More menu                                                        |

`/blogs` redirects to `/blog`. `/contact` redirects to `/#contact`.

## One Line

The home page is one continuous line: it leaves the portrait's shoulder, becomes each project, the career route, the year on GitHub, water and a barbell, and ends as the signature.

- `features/thread` joins everything marked `data-thread` into one SVG path, in DOM order, and draws it with the scroll. `ThreadShape` reserves room for a drawing; `ThreadVia` steers it down a margin so it does not cross text. Under 768px it uses a left rail instead.
- The arrowhead rides the pen tip. At the top of the page the tip is kept inside the first screen; on wider screens a "scroll" button sits beside it.
- On a phone the hero is exactly one screen: the words scale with the screen height and the portrait fills what is left (`.hero-fit` in `styles/globals.css`).
- `features/smooth-scroll` (Lenis) damps wheel scrolling; touch is native and reduced motion turns it off. The main bar hides on the way down and returns on the way up.
- Project drawings live in `modules/projects/drawings.ts` and double as covers. A new project on the home page needs a drawing there and a `featured` number in its frontmatter.
- The GitHub chart is the line itself: each week lifts it by that week's activity, and a range input reads out any week.

## Content

- Source: the CV. Work done for an employer is described at CV level only: no revenue, usage numbers, internal tool names, colleague names or chat links. This repository is public.
- Projects: an Ascend case study, then personal projects, with a screenshot where one exists.
- Testimonials: left out until there are quotes with permission.
- WhatsApp contact link; the resume PDF includes the phone number.

## Contributions graph

Read from GitHub's public calendar page and refreshed daily. If GitHub changes that page, the section falls back to a profile link.

## Analytics page

- Data: Vercel Web Analytics query API, read on the server and cached for an hour. Without a token the page says it is not connected.
- The page is public, so only well-known referrers are named; all others count as "Other".
- Map: Natural Earth via `world-atlas`, rendered on the server.
