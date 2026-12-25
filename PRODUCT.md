# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** French-speaking tech recruiters, engineering managers, and hiring leads evaluating candidates for a 2-year software development alternance (web, mobile, back-end, or fullstack) in or around Lyon.
- **Job to be done:** Quickly verify Quentin Lucien-Reinette's technical breadth, concrete project work, professional readiness, and alternance availability, then initiate contact.

## Product Purpose

A personal software developer portfolio for Quentin Lucien-Reinette (3rd year Bachelor Développement at Lyon Ynov Campus, currently in a 1-year alternance at Lyon Ynov Campus) to present his profile, development skills, and completed projects so hiring teams can assess fit and reach out about a 2-year software development alternance starting September 2027.

Success means a recruiter or hiring manager understands Quentin's software development capabilities within a single visit and sends an interview or contact inquiry through the site.

## Positioning

Versatile software developer (open across web, mobile, back-end, and fullstack rather than locked into one specialization), backed by practical systems literacy (Proxmox home server on a small PC, Linux, Docker), real professional experience (current 1-year alternance at Lyon Ynov Campus building web projects with React, Supabase, and Turso plus mentoring students, and a prior Fullstack internship at Le Geai éditions), and international adaptability (European volunteering, fluent English). DevOps/infra skills support his developer profile rather than positioning him for an ops-only role.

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
  - Confirmed target is a **2-year software development alternance** (open across web, mobile, back-end, or fullstack), starting **September 2027** (rhythm: 2 weeks in company / 1 week in training).
  - Currently in **3rd year of Bachelor Développement** at Lyon Ynov Campus and currently in a **1-year alternance** at Lyon Ynov Campus (web projects with React, Supabase, Turso + student mentorship).
- **Pending / undecided:**
  - Exact URLs for GitHub repositories, LinkedIn profile, downloadable CV PDF, direct email, and live project demos are planned by the user but not yet in the repository.

## Brand Commitments

- **Identity:** Personal brand under the name **Quentin Lucien-Reinette** (page title `Quentin L.R.`).
- **Assets:** Profile portrait (`src/assets/photo.webp`), favicon (`public/favicon.ico`), and 12 technology icons (`src/assets/icons/`).
- **Voice:** Direct, grounded, French first-person technical voice focused on concrete engineering work rather than hype.

## Evidence on Hand

- **Profile photo:** `src/assets/photo.webp`
- **Bio & structured copy:** `src/assets/contents.json`
- **6 documented entries (in `src/assets/contents.json`):**
  1. Lyon Ynov Campus (current 1-year alternance: internal web projects with React, Supabase, Turso + student technical mentorship & occasional classes)
  2. Le Geai éditions (internship: Angular front-end + Laravel back-end showcase site)
  3. Project Manager (decoupled 2-repo Kanban app: React client + Go/GORM/MySQL 8.0 REST API with JWT, transactions, context propagation, Docker Compose)
  4. Application mobile (React Native + Supabase, 3 dynamic screens, auth & DB)
  5. HeroArena (C#/.NET WPF MVVM turn-based Pokémon-inspired game with async battle engine, EF Core, SQL Server)
  6. Homelab Proxmox (Proxmox VE hypervisor on a dedicated PC, Linux VMs/containers, Tailscale remote access)
- **14 skill icons (`src/assets/icons/`):** Angular, Vue.js, React, JavaScript, Go, PHP, SQL, Supabase, Linux, Docker, Python, Java, C Sharp, Flutter.
- **Absences (do not fabricate):** No testimonials, metrics/benchmarks, project screenshots, live demo URLs, GitHub repo URLs, LinkedIn URL, or CV PDF file are in the repo yet. Do not invent links, quotes, or dates.

## Product Principles

1. **Proof over claims:** Ground the portfolio in real projects, real stack breadth (from Linux/Docker ops to fullstack & mobile), and real internship work rather than generic buzzwords.
2. **Fast recruiter evaluation:** Make Quentin's target role (2-year software development alternance), capabilities, and contact path effortless to verify.
3. **Honest evidence:** Never fabricate project links, screenshots, metrics, or testimonials; leave slots ready for real assets the user provides.
4. **Low-friction static delivery:** Preserve the fast, self-contained static Vue/Vite architecture, zero-flash theme switching, and Formspree delivery on GitHub Pages.
