# StageVoice Studio

Source code for **[stagevoicestudio.co.uk](https://www.stagevoicestudio.co.uk/)**, the website for StageVoice Studio: vocal coaching, acting coaching and headshots in London, run by Ipek Pinar Erkol and Parnian Tassaodi.

It is a single-page site built with React, TypeScript and Vite, with animations from Framer Motion.

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for the dev server and production build
- [Framer Motion](https://motion.dev/) for scroll and hover animations
- Google Fonts: Cormorant Garamond, Poiret One and Jost
- Third-party services:
  - [Cal.eu](https://www.cal.eu/stagevoicestudio) for booking and payments
  - [Behold](https://behold.so/) for the Instagram feed in the Gallery section

## Getting started

You need [Node.js](https://nodejs.org/) (a current LTS version).

```bash
npm install
```

```bash
npm run dev
```

The site then runs at http://localhost:5173.

### Scripts

| Command           | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Starts the local dev server with hot reload          |
| `npm run build`   | Type-checks with `tsc`, then builds into `dist/`     |
| `npm run preview` | Serves the production build locally for a last check |

## Project structure

```
├── index.html            # Page shell: SEO meta tags, Open Graph, schema.org data, fonts
├── public/               # Static files served as-is (images, favicon, logo)
├── src/
│   ├── main.tsx          # React entry point
│   ├── App.tsx           # Puts the page sections in order
│   ├── index.css         # Global styles and CSS variables (colours, fonts, shadows)
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── sections/         # One file per page section, in page order:
│       ├── Hero.tsx
│       ├── Services.tsx  # Services and prices
│       ├── About.tsx     # "Meet the Team"
│       ├── Booking.tsx   # Link to the Cal.eu booking page
│       ├── Gallery.tsx   # Instagram feed (Behold widget)
│       └── Contact.tsx
└── Vocal coaching website designs/   # Original design mock-ups (not part of the build)
```

## Common edits

| To change...                     | Edit                                                                      |
| -------------------------------- | ------------------------------------------------------------------------- |
| Services, prices or features     | the `services` list in `src/sections/Services.tsx`                        |
| Team bios and photos             | `src/sections/About.tsx`; put photos in `public/`                         |
| Booking link                     | `CAL_URL` in `Hero.tsx`, `Services.tsx` and `Booking.tsx`                 |
| Contact email                    | `EMAIL` in `src/sections/Contact.tsx` and `src/components/Footer.tsx`     |
| Instagram link                   | `INSTAGRAM_URL` in `Contact.tsx`, `Gallery.tsx` and `Footer.tsx`          |
| Instagram feed widget            | `BEHOLD_ID` in `src/sections/Gallery.tsx`                                 |
| Colours and fonts                | the CSS variables at the top of `src/index.css`                           |
| Page title, description, SEO     | the meta tags and schema.org block in `index.html`                        |

Some values are repeated across files, so search the whole `src/` folder when you change a link or the email address.

When you change prices, also update the "from £…/hr" wording in the meta descriptions in `index.html`, so search results show the right price.

## Deployment

The live site is **[stagevoicestudio.co.uk](https://www.stagevoicestudio.co.uk/)** and is deployed from the `main` branch. Changes pushed to `main` go live after the host rebuilds the site.

Build settings for the host:

- Build command: `npm run build`
- Output directory: `dist`
- Framework preset: Vite
