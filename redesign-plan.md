## Revised Redesign Plan: The Pragmatic Workbench

This plan incorporates the architectural, UX, and accessibility decisions confirmed during the design critique.

---

### 1. Visual Direction & Identity

* **Theme:** "The Pragmatic Workbench" — clean, high-density engineering showcase prioritizing scannability, legibility, and verified evidence over decorative developer gimmicks.
* **Prohibited Chrome:** No simulated IDE breadcrumbs (`/docs/portfolio`), terminal window bars, or monospace syntax prefixes (`01 //`).
* **Dark Palette:**
  * Background Canvas: Midnight Navy (`#0b0f19`)
  * Elevated Containers: Slate (`#161f30`)
  * Structural Borders: Solid Slate (`#2d3a4f`), avoiding low-contrast hairlines
  * Primary Text: Crisp Off-White (`#f8fafc`)
  * Secondary Text: Muted Slate-400 (`#94a3b8`, WCAG AA ≥ 4.5:1 compliant)
  * Accent: Emerald Green (`#10b981`), reserved exclusively for live availability and primary action cues
* **Light Palette:**
  * Clean white canvas (`#ffffff`), soft slate cards (`#f8fafc`), dark navy headings (`#0f172a`), and slate-600 body text (`#475569`).

---

### 2. Layout & Page Architecture

#### A. Desktop (≥ 1024px): Asymmetric Split
* **Left Rail (~32% width, Sticky):**
  * Profile portrait (rounded).
  * Full name in bold off-white, followed by the role subtitle.
  * Availability badge with live emerald-green indicator.
  * **"About Me" Narrative:** Placed directly in the left rail under identity, resolving vertical whitespace imbalance and keeping personal background in view.
  * Primary CTA: Full-width "Download CV (PDF)" button.
  * Social links (GitHub, LinkedIn, Email).
  * Bottom footer: Theme toggle and location pin (Lyon, France).
* **Right Canvas (~68% width, Scrolling):**
  * Direct flow into content sections without a distracting top utility bar.

#### B. Mobile (< 1024px): Responsive Conversion
* **Sticky Top Bar:**
  * Compact name/identity and live availability indicator.
  * **Direct "CV" button pinned in the bar** (one-tap download for phone recruiters without opening a menu).
  * Slide-out navigation drawer toggle for section jumping.
* **Canvas Flow:**
  * Linear stack: Identity & Bio → Experience → Projects → Skills → Contact.

---

### 3. Content Sections (Right Canvas on Desktop)

1. **Professional Experience:**
   * Prominent full-width rectangular card showcasing the commercial internship at **Le Geai éditions** (Angular, Laravel).
   * Key achievements, role context, and bordered tech stack tags.
2. **Technical Projects:**
   * Balanced 2-column grid of uniform project cards:
     * Mobile App (React Native, Supabase)
     * Fullstack Forum (Go, JavaScript, SQLite, REST API)
     * Homelab & Sysadmin (Raspberry Pi, Docker, Linux)
     * Game Development (Unreal Engine)
   * Each card includes title, concise technical description, direct GitHub/demo links, and small bordered tech tags.
3. **Technical Skills:**
   * 3-column category grid:
     * *Back-end & Système* (Go, Python, PHP, Linux, Docker, SQL)
     * *Front-end & Mobile* (Vue.js, React, React Native, Flutter, JavaScript)
     * *Outils & Autres* (Git, C#, Unreal Engine)
   * Each skill is a compact badge combining an SVG icon with a crisp text label.
4. **Contact:**
   * Clean card housing the verified contact form (Vee-Validate, Yup, Formspree).
   * Emerald submit button.

---

### 4. Implementation Steps

1. **Data Schema:** Update `src/assets/contents.json` to extract `experience` into its own top-level array.
2. **Assets:** Add `public/cv.pdf` placeholder.
3. **Structure:** Refactor `src/App.vue` into the two-column grid layout with sticky left rail and responsive mobile top bar.
4. **Styling:** Update `src/assets/base.css` and `src/assets/main.css` to introduce the revised color tokens and remove deprecated section styles.
