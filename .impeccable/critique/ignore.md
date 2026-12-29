# Ignored Critique Findings (Settled Decisions)

Do not report or reverse the following deliberate architectural, accessibility, and content choices:

- **Escape key scoping (`ProjectsSection.vue`):** `Escape` closes an open project dossier only when focus is inside `#projets` (`@keydown.escape`). Do not move it to `window`, which hijacks focus and scroll from `#contact` when Project 01 is auto-opened on desktop.
- **No eyebrow above `<h1>` (`HeroSection.vue`):** Keep the Hero free of any kicker/eyebrow above `<h1>`. Mobile/tablet availability sits below `<h1>` (`.hero-availability`, hidden at `>=1120px` where the header `.availability-seal` appears).
- **No `↗` arrow on non-link `.plate-repo` (`ProjectCard.vue`):** Reserve `↗` exclusively for external `<a>` links opening a new tab. Project card repo badges (`Code`, `2 dépôts`) are framed metadata, not direct links.
- **Project heading hierarchy (`ProjectsSection.vue`, `ProjectCard.vue`, `ProjectDossier.vue`):** Group titles (`Expériences professionnelles`, `Projets techniques`) are `<h3>`, card titles are `<h4>`, dossier titles are `<p tabindex="-1">` (avoiding duplicate consecutive `<h4>`s on mobile while `role="region" :aria-label` labels the dossier), and dossier subsections are `<h5>`.
- **Desktop default-open dossier 01 (`ProjectsSection.vue`):** Auto-opening `01 Lyon Ynov Campus` on `>=1024px` is intentional to foreground current alternance work immediately.
- **No public email & pending CV (`src/assets/contents.json`):** The author intentionally does not publish a direct email address (contact runs through the Formspree form and LinkedIn). `profile.links.cv` remains empty until a real PDF is added. Never fabricate either.
- **Colorized skill icons (`SkillsSection.vue`):** Vendor technology SVGs intentionally retain their brand colors (`linux.svg` carries a light outer stroke for dark-mode legibility).
