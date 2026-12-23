# ahmednaoum.dev

The portfolio of Ahmed Naoum, product engineer. The home page is one drawn line that starts at the portrait and runs through every section to the signature.

Built with Next.js, React, Tailwind CSS and Content Collections, deployed on Vercel.

## Run it

Needs Node 22 or later and pnpm.

```sh
pnpm install
pnpm dev
```

The site is then on http://localhost:3000.

## Environment

Only the public analytics page needs variables. Copy `.env.example` to `.env.local` and fill it in; without them the page says it is not connected. Web Analytics must also be enabled on the Vercel project.

## Check it

```sh
pnpm format
pnpm lint && pnpm typecheck && pnpm test && pnpm check:arch && pnpm build
```

## Change the content

| What                    | Where                            |
| ----------------------- | -------------------------------- |
| Project                 | `content/projects/*.mdx`         |
| Blog post               | `content/blogs/*.mdx`            |
| Work experience         | `src/modules/experience/data.ts` |
| Skills and education    | `src/modules/profile/`           |
| Links, email, job title | `src/lib/site.ts`                |
| CV                      | `public/ahmed-naoum-cv.pdf`      |

A project or post shows once it has `published: true`; `content-collections.ts` lists the fields. A project on the home page also needs a `featured` number and a drawing in `src/modules/projects/drawings.ts`.

## How it is built

See [ARCHITECTURE.md](ARCHITECTURE.md).

## License

[MIT](LICENSE). The fonts in `assets/fonts` have their own license (`OFL.txt`).
