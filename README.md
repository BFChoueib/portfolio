# Choueib Ben Fraj — Portfolio

Personal portfolio of **Choueib Ben Fraj**, Software Engineering Student at the Faculté des Sciences de Monastir, Tunisia. Built with React, Vite and plain CSS.

- Dark theme by default, with a persistent light/dark toggle
- English by default, with a complete EN/FR toggle
- Responsive from 320 px phones to wide desktops
- Filterable projects with an accessible detail dialog
- Subtle scroll reveals and entrance animations (disabled for reduced-motion users)
- Self-hosted Inter and JetBrains Mono fonts via Fontsource
- SEO basics: title, meta description, Open Graph/Twitter tags, JSON-LD, sitemap, robots.txt
- Automatic deployment to GitHub Pages via GitHub Actions

**Live site (after Pages is enabled):** https://bfchoueib.github.io/portfolio/

---

## Run locally

```bash
npm install
npm run dev
```

Vite serves the site at **http://localhost:5173/portfolio/** because the base path is `/portfolio/`.

```bash
npm run build     # production build in dist/
npm run preview   # preview the production build
```

Requires Node.js 20.19+ or 22.12+ (the GitHub Actions workflow uses Node 22).

---

## What still needs your input

Everything that is waiting for content is marked in the code with `[ADD …]`. Search the repo for `[ADD` to find all of them. The UI hides buttons whose link is still a placeholder, so nothing looks broken.

| Item | Where | Status |
|---|---|---|
| CV PDF | `public/CV_Choueib_Ben_Fraj.pdf` | **Add the file.** The hero “Download CV” button already points to it (`/portfolio/CV_Choueib_Ben_Fraj.pdf` on Pages). |
| FactureStock screenshot | `src/data/projects.js` → `image` + `imageAlt` | Currently an original SVG illustration + “screenshot coming soon” note. Drop a real image in `public/projects/` and replace the `[ADD SCREENSHOT …]` value. |
| Game Library Management screenshot | `src/data/projects.js` → `image` + `imageAlt` | Same as above. |
| Live demo links | `src/data/projects.js` → `links.demo` | No project has a verified live demo yet, so every “Live demo” button is hidden. Replace the `[ADD LIVE DEMO LINK …]` placeholder or `null` with a real `https://` URL. |
| Repository links | `src/data/projects.js` → `links.github` | Already wired for all four current projects. |

Notes:

- **StudyRooms** and **House Price Prediction** already use real images from the public repositories (`public/projects/studyrooms-chat.jpg` and `public/projects/house-price-importance.png`).
- The House Price Prediction GitHub Pages URL (`https://bfchoueib.github.io/projet-ml-prix-maisons/`) returned **404** when this site was built, so its “Live demo” button is hidden until the page is live. Add the URL to `links.demo` once it resolves.
- The FactureStock GitHub button points to `BFChoueib/facturestock-soa` (the public microservices version).

---

## Project content: one data file

All project content lives in [`src/data/projects.js`](src/data/projects.js). To add a project, copy an object in the `projects` array and edit it:

```js
{
  id: 'my-project',                         // unique slug
  title: { en: 'My Project', fr: 'Mon Projet' },
  summary: { en: '…', fr: '…' },            // card text
  description: { en: '…', fr: '…' },        // dialog overview
  highlights: [{ en: '…', fr: '…' }],       // dialog bullet points
  tech: ['Java', 'React'],
  categories: ['web'],                      // web | backend | ai | games
  links: { github: 'https://…', demo: '[ADD LIVE DEMO LINK]' },
  image: '[ADD SCREENSHOT — description, 1600×1000]',
  imageAlt: { en: '…', fr: '…' },
  visual: 'invoices',                       // fallback illustration while no image
  status: null,                             // or { en: 'In progress', fr: 'En cours' }
}
```

- **Buttons appear automatically** when `links.github` / `links.demo` is a valid `http(s)` URL. Placeholders and `null` hide them.
- **Images:** use a path under `public/`, e.g. `'/projects/my-project.webp'` with `imageFit: 'cover'` (default) or `'contain'`. Until then, `image` should start with `[ADD` and the card shows a generated illustration.
- **Fallback illustrations:** available `visual` keys are `invoices`, `library` and `chart` (see `src/components/ProjectArtwork.jsx`). Any other `visual` value falls back to the `invoices` artwork.
- **Filters** live in `projectFilters` at the bottom of `projects.js`; labels are in `src/data/translations.js` under `projects.filters` (EN + FR). The current filters are All, Web, Backend / Microservices, AI / ML, Games. If you add an IoT project, add `'iot'` to `projectFilters`, both `filters` objects in translations, and include `'iot'` in the project's `categories`.
- **CV, email, social links and skill groups** are in `src/data/profile.js`.
- **Timeline** content is in `src/data/timeline.js`.
- **Interface copy** (EN/FR) is in `src/data/translations.js`.

---

## Deployment (GitHub Pages)

The repo is configured for `https://bfchoueib.github.io/portfolio/`:

1. `vite.config.js` sets `base: '/portfolio/'`.
2. `.github/workflows/deploy.yml` builds with Node 22 and deploys `dist/` through GitHub Pages Actions on every push to `main` (or manual `workflow_dispatch`).
3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Push to `main` and the workflow publishes the site.

If you later use a custom domain or a `BFChoueib.github.io` user-site repository:

- change `base` in `vite.config.js` to `'/'`;
- update the canonical, Open Graph (`og:url`, `og:image`) and JSON-LD URLs in `index.html`;
- update `public/robots.txt` and `public/sitemap.xml`.

The Open Graph image is `public/og-image.png` (1200×630).

---

## Structure

```text
portfolio/
├─ .github/workflows/deploy.yml   # GitHub Pages deployment
├─ public/
│  ├─ CV_Choueib_Ben_Fraj.pdf     # add this file (see checklist)
│  ├─ favicon.svg
│  ├─ og-image.png
│  ├─ robots.txt
│  ├─ sitemap.xml
│  └─ projects/                   # real project images
├─ src/
│  ├─ components/                 # Header, Hero, About, Skills, Projects, Journey, Contact, Footer, Modal, Artwork, Icon…
│  ├─ data/
│  │  ├─ profile.js               # contact info, socials, skill groups
│  │  ├─ projects.js              # all project content
│  │  ├─ timeline.js              # education, clubs, goal
│  │  └─ translations.js          # EN/FR interface copy
│  ├─ styles/                     # tokens.css, layout.css, sections.css, projects.css
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ utils.js
├─ index.html
├─ vite.config.js
└─ package.json
```

---

## Privacy

The public site contains **no phone number**, no company or internship names, and no analytics or third-party trackers.
