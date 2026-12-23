# Marta · Asistente virtual

My website, built with [Astro](https://astro.build) and hosted on Cloudflare (Workers).
Cloudflare is connected to this GitHub repository: every change saved on the `main`
branch is built (`npm run build`) and published (`npx wrangler deploy`) automatically
in a minute or two. The publishing settings live in `wrangler.jsonc`.

## Where to change things

| What | File |
| --- | --- |
| Name, logo, email, booking link, Instagram, LinkedIn, IMDb, photos, productions, Adobe Fonts link | `src/data/site.ts` |
| Colours, fonts, sizes, spacing (the token system) | `src/styles/tokens.css` |
| The words in each section | `src/components/` (one file per section) |
| The order of the sections | `src/pages/index.astro` |
| Photos and other files | `public/` |
| Cloudflare settings (project name, output folder) | `wrangler.jsonc` |

On GitHub you can edit any file in the browser: open it and click the pencil icon,
then **Commit changes**. Cloudflare rebuilds the site by itself.

### Sections

| Section | File |
| --- | --- |
| Header | `Header.astro` |
| Tus tareas, resueltas | `Hero.astro` |
| Esta semana | `ThisWeek.astro` |
| ¿Qué hay en la carpeta? | `Services.astro` |
| Un lugar para cada cosa | `Organise.astro` |
| IA y automatización | `AiAutomation.astro` |
| Del set de rodaje a tu correo | `About.astro` |
| Cómo funciona | `Process.astro` |
| ¿Despejamos tu agenda? | `Contact.astro` |
| Footer | `Footer.astro` |

`Polaroid.astro` and `Ticket.astro` are small pieces reused by several sections.

## Adding your photos

1. Upload the photo into the `public` folder (e.g. `tu-foto.jpg`).
2. In `src/data/site.ts`, set `photo: '/tu-foto.jpg'` (or `setPhoto` for the film-set photo).
3. Describe the photo in `photoAlt` (or `setPhotoAlt`) for people who can't see it.

## Using an Adobe font

1. In Adobe Fonts, add the font to a web project and copy the address from its embed code
   (it looks like `https://use.typekit.net/abc1234.css`).
2. Paste it into `adobeFontsUrl` in `src/data/site.ts`.
3. In `src/styles/tokens.css`, put the font's CSS name first in the token you want,
   e.g. `--font-display: 'your-font-name', 'Instrument Serif', serif;`

## Cloudflare settings

- The project in the Cloudflare dashboard must be called **sitio-web**, the same as
  `name` in `wrangler.jsonc`. If you rename one, rename the other.
- Build command: `npm run build` · Deploy command: `npx wrangler deploy`
- Root directory: `sitio-web` (the site lives in this folder of the repository;
  without it, Cloudflare cannot find `package.json` and the build fails).

## Working on your computer (optional)

Needs [Node.js](https://nodejs.org) 22 or newer.

```sh
npm install      # once
npm run dev      # preview at http://localhost:4321 while you edit
npm run preview  # preview the built site the way Cloudflare serves it
npm run deploy   # build and publish from your computer (asks you to log in to Cloudflare)
```
