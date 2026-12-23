# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** French-speaking tech recruiters, engineering managers, and hiring leads evaluating candidates for a 2-year Fullstack & Mobile alternance (apprenticeship) in or around Lyon.
- **Job to be done:** Quickly verify Quentin Lucien-Reinette's technical breadth, concrete project work, professional readiness, and alternance availability, then initiate contact.

## Product Purpose

A personal software developer portfolio for Quentin Lucien-Reinette (Bachelor Informatique at Lyon Ynov Campus) to present his profile, technical skills, and completed projects so hiring teams can assess fit and reach out about a 2-year Fullstack & Mobile alternance.

Success means a recruiter or hiring manager understands Quentin's end-to-end capabilities within a single visit and sends an interview or contact inquiry through the site.

## Positioning

Full-spectrum builder: comfortable across the stack from Linux/Docker homelab administration on Raspberry Pi up to end-to-end fullstack web and mobile applications, backed by real production internship experience (Le Geai éditions) and adaptability (European volunteering, fluent English).

## Operating Context

- Evaluated asynchronously by recruiters and engineering leads alongside a CV, LinkedIn profile, and GitHub repositories during alternance screening.
- Hosted as a static site on GitHub Pages (`vite.config.js` `base: '/'`), deployed via GitHub Actions, with Cloudflare Web Analytics (`index.html`).
- Contact inquiries are delivered serverlessly through Formspree (`VITE_FORMSPREE_URL`).

## Capabilities and Constraints

- **Language:** French-only (`lang="fr"`). Keep all user-facing copy in French.
- **Core features to preserve:**
  - Single-page portfolio sections (`Accueil`, `À propos`, `Compétences`, `Projets`, `Contact`) with section navigation.
  - Light / dark theme toggle with system preference detection, `localStorage` persistence, and zero-flash load script in `index.html`.
  - Validated contact form (`vee-validate` + `yup`) submitting to Formspree.
  - Static build deployed to GitHub Pages via GitHub Actions.
- **Content & copy state:**
  - Confirmed target is a **2-year alternance** (Fullstack & Mobile); `src/assets/contents.json` currently still states "une alternance d'un an" and needs updating during content/UI work.
  - Alternance rhythm currently listed in repo copy: 2 weeks in company / 1 week in training, starting Summer 2026 (`src/assets/contents.json`).
- **Pending / undecided:**
  - Exact URLs for GitHub repositories, LinkedIn profile, downloadable CV PDF, and live project demos are planned by the user but not yet in the repository.

## Brand Commitments

- **Identity:** Personal brand under the name **Quentin Lucien-Reinette** (page title `Quentin L.R.`).
- **Assets:** Profile portrait (`src/assets/photo.webp`), favicon (`public/favicon.ico`), and 12 technology icons (`src/assets/icons/`).
- **Voice:** Direct, grounded, French first-person technical voice focused on concrete engineering work rather than hype.

## Evidence on Hand

- **Profile photo:** `src/assets/photo.webp`
- **Bio & structured copy:** `src/assets/contents.json`
- **6 documented projects (text descriptions in `src/assets/contents.json`):**
  1. Application mobile (React Native + Supabase, 3 dynamic screens, auth & DB)
  2. Forum Fullstack (Go, JavaScript, SQLite, REST API, auth)
  3. Homelab et Administration Système (Raspberry Pi, Linux, Docker, Samba)
  4. Développement de Jeu Vidéo (Unreal Engine Blueprints, Git team project)
  5. Développeur Fullstack chez Le Geai éditions (internship: Angular front-end + Laravel back-end showcase site)
  6. Portfolio Personnel (Vue.js)
- **12 skill icons (`src/assets/icons/`):** Go, JavaScript, Python, PHP, Vue.js, React, Java, SQL, Flutter, Linux, Docker, C Sharp.
- **Absences (do not fabricate):** No testimonials, metrics/benchmarks, project screenshots, live demo URLs, GitHub repo URLs, LinkedIn URL, or CV PDF file are in the repo yet. Do not invent links, quotes, or dates.

## Product Principles

1. **Proof over claims:** Ground the portfolio in real projects, real stack breadth (from Linux/Docker ops to fullstack & mobile), and real internship work rather than generic buzzwords.
2. **Fast recruiter evaluation:** Make Quentin's target role (2-year Fullstack & Mobile alternance), capabilities, and contact path effortless to verify.
3. **Honest evidence:** Never fabricate project links, screenshots, metrics, or testimonials; leave slots ready for real assets the user provides.
4. **Low-friction static delivery:** Preserve the fast, self-contained static Vue/Vite architecture, zero-flash theme switching, and Formspree delivery on GitHub Pages.
