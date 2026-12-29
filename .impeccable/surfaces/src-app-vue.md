---
version: 1
slug: 'src-app-vue'
primary_target: 'src/App.vue'
related_targets: ['index.html', 'src/assets/contents.json']
---

# Surface Brief - Portfolio (`src/App.vue`)

- **Scope:** Full single-page redesign of Quentin Lucien-Reinette's personal portfolio (`index.html`, `src/App.vue`, `src/assets/*`, `src/components/*`).
- **Mode:** `Experience` (artifact-led portfolio; work and clarity lead, chrome recedes).
- **Audience & Job:** French tech recruiters and engineering leads in/around Lyon evaluating Quentin (3rd year Bachelor Développement, currently in a 1-year alternance at Lyon Ynov Campus) for a 2-year software development alternance (open across web, mobile, back-end, or fullstack; 2 weeks company / 1 week training, starting September 2027) and initiating contact.
- **Proof & Content:**
  - Untinted portrait (`src/assets/photo.webp`), **without** any circular details bubble/stamp overlapping the photo corner.
  - 6 entries in `src/assets/contents.json` arranged as 2 featured professional experiences (**Lyon Ynov Campus** current 1-year alternance: React, Supabase, Turso + student mentorship; **Le Geai éditions** production internship: Angular + Laravel) above 4 technical projects (**Project Manager** React + Go/GORM/MySQL Kanban in 2 repos, **Application mobile** React Native/Supabase, **HeroArena** C#/.NET WPF MVVM game with EF Core/SQL Server, and **Homelab Proxmox** Proxmox VE on a dedicated PC, Linux VMs/containers, Tailscale).
  - Positioning leads with versatile software development (web, mobile, back-end, fullstack), with Linux/Docker/Proxmox as a supporting systems foundation.
  - Group labeled skills into 3 domains (`Front-end & Mobile`, `Back-end & Données`, `Environnement & Déploiement`) aligned with actual project stacks, plus a lower-weight academic strip.
  - Expandable project details (inline or drawer) for architecture layers, role, stack, and optional links.
- **Preserved Constraints & Anti-goals:**
  - French-only (`lang="fr"`), Formspree contact form (hardened with inline `role="status"`/`role="alert"`, submitting state, French Yup validation, missing-URL guard), zero-flash light/dark theme toggle + `localStorage`, GitHub Pages static build (`base: '/'`), Cloudflare Web Analytics.
  - Full WCAG AA contrast (≥4.5:1 text/links, ≥3:1 form borders) in both light and dark plates, accessible mobile drawer (`aria-expanded`, `inert`, `Escape`, backdrop close), `:focus-visible` rings, ≥44×44px touch targets, `prefers-reduced-motion`.
  - Anti-goals: no flashy 3D or scroll-jacking gimmicks; no traces of `create-vue` starter tokens or green accent; no fabricated links, testimonials, or metrics.
- **Open Decisions (user-supplied later):** Real URLs for GitHub, LinkedIn, CV PDF, and individual project repositories/demos (wire clean config-driven slots in `contents.json` that stay hidden/inactive until populated).

## Direction contract

- **THESIS:** Quentin's portfolio is an engineered technical plate - hairline-ruled, crosshair-registered, and immediately scannable - refusing the centered-avatar `create-vue` starter template and glowing dark-mode developer clichés.
- **OWN-WORLD:** Uncoated near-white stock (`#F5F4F6` with subtle warm/cool edge drift) paired with a matched deep-ink dark plate (`#141618`), `#16181A` ink, `#C9C7C4` 1px hairlines, `#DCDDF3` periwinkle availability seal, 8px dot-matrix voids, `+` corner registration crosshairs around untinted portrait photography (no corner bubble), 0-radius ink-filled primary and 1px outlined secondary rectangular controls, and `Archivo` + `JetBrains Mono` typography.
- **STORY:** A Lyon recruiter immediately reads 2-year Fullstack & Mobile alternance availability and Quentin's Linux-to-production-app breadth, expands _Le Geai éditions_ and the 3 companion projects to verify architecture and stack, and contacts Quentin through a hardened French Formspree flow or external links.
- **FIRST VIEWPORT:** 72px sticky mono navigation bar with Lyon 2-year alternance seal; asymmetric Hero pairing oversized grotesque headline, concise summary, primary `Me contacter` + secondary `Déplier les projets` + external link slots on the left with Quentin's crosshair-registered untinted portrait on the right; 4-column hairline-divided project strip anchored at the bottom edge of the first viewport (matching `.impeccable/mocks/decision/challenger-plate.html` minus the portrait corner stamp).
- **FORM:** Registered plate (`design-annual-s-plate-section`, winning challenger from re-roll round 2, code-led build path); `seed:b9e18f98eeae76c5`.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
