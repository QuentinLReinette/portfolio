---
name: Quentin Lucien-Reinette Portfolio
description: Hairline-ruled technical plate portfolio for a Lyon-based software developer.
colors:
  periwinkle-seal: '#dcddf3'
  periwinkle-seal-dark: '#262840'
  periwinkle-seal-ink-dark: '#e4e6ff'
  alert-crimson: '#b91c1c'
  alert-crimson-tint: '#fef2f2'
  alert-crimson-dark: '#fca5a5'
  confirm-forest: '#15803d'
  confirm-forest-tint: '#f0fdf4'
  confirm-forest-dark: '#86efac'
  uncoated-stock: '#f5f4f6'
  warm-stock-edge: '#faf6f5'
  cool-stock-edge: '#eef3ef'
  plate-surface: '#ffffff'
  recessed-stock: '#efeff1'
  graphite-ink: '#16181a'
  slate-caption: '#4a4e54'
  drafting-hairline: '#c9c7c4'
  field-border: '#6e737b'
  deep-ink-stock: '#141618'
  dark-plate-surface: '#1b1e22'
  chalk-ink: '#efeee9'
  muted-chalk: '#b4b7bc'
  dark-hairline: '#2d3138'
  dark-field-border: '#787f8a'
typography:
  display:
    fontFamily: "'Archivo', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 'clamp(2.5rem, 5.2vw, 4.75rem)'
    fontWeight: 400
    lineHeight: 0.99
    letterSpacing: '-0.025em'
  headline:
    fontFamily: "'Archivo', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: 'clamp(1.65rem, 2.6vw, 2.25rem)'
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: '-0.02em'
  title:
    fontFamily: "'Archivo', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: '1.25rem'
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: '-0.01em'
  body:
    fontFamily: "'Archivo', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: '1.0625rem'
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: 'tnum'
  body-sm:
    fontFamily: "'Archivo', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: '0.9375rem'
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "'Archivo', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: 1.45
  mono-label:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: '0.75rem'
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: '0.13em'
  mono-control:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: '0.75rem'
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: '0.12em'
rounded:
  none: '0px'
spacing:
  2xs: '0.25rem'
  xs: '0.5rem'
  sm: '0.75rem'
  md: '1.25rem'
  lg: '2rem'
  xl: '3rem'
  2xl: '4.5rem'
components:
  button-primary:
    backgroundColor: '{colors.graphite-ink}'
    textColor: '{colors.uncoated-stock}'
    typography: '{typography.mono-control}'
    rounded: '{rounded.none}'
    padding: '0.75rem 1.5rem'
    height: '44px'
  button-primary-hover:
    backgroundColor: 'transparent'
    textColor: '{colors.graphite-ink}'
  button-secondary:
    backgroundColor: 'transparent'
    textColor: '{colors.graphite-ink}'
    typography: '{typography.mono-control}'
    rounded: '{rounded.none}'
    padding: '0.75rem 1.5rem'
    height: '44px'
  button-secondary-hover:
    backgroundColor: '{colors.graphite-ink}'
    textColor: '{colors.uncoated-stock}'
  availability-seal:
    backgroundColor: '{colors.periwinkle-seal}'
    textColor: '{colors.graphite-ink}'
    typography: '{typography.mono-label}'
    rounded: '{rounded.none}'
    padding: '0.5rem 0.85rem'
  project-plate:
    backgroundColor: 'transparent'
    textColor: '{colors.graphite-ink}'
    rounded: '{rounded.none}'
    padding: '1.5rem 1.25rem'
  project-plate-selected:
    backgroundColor: '{colors.plate-surface}'
    textColor: '{colors.graphite-ink}'
  project-dossier:
    backgroundColor: '{colors.plate-surface}'
    textColor: '{colors.graphite-ink}'
    rounded: '{rounded.none}'
    padding: '2rem'
  form-input:
    backgroundColor: '{colors.uncoated-stock}'
    textColor: '{colors.graphite-ink}'
    rounded: '{rounded.none}'
    padding: '0.75rem 0.875rem'
  icon-button:
    backgroundColor: 'transparent'
    textColor: '{colors.graphite-ink}'
    rounded: '{rounded.none}'
    height: '44px'
    width: '44px'
  stack-chip:
    backgroundColor: '{colors.recessed-stock}'
    textColor: '{colors.graphite-ink}'
    typography: '{typography.mono-label}'
    rounded: '{rounded.none}'
    padding: '0.35rem 0.65rem'
---

# Design System: Quentin Lucien-Reinette Portfolio

## Overview

**Creative North Star: "The Registered Technical Plate"**

This portfolio treats software engineering work like an architectural print plate: hairline-ruled, crosshair-registered, and immediately scannable by technical recruiters. Uncoated near-white stock in light mode and a matched deep-ink plate in dark mode let typography, project architecture, and untinted portrait photography carry the page without decorative chrome.

The system explicitly rejects glowing dark-mode developer clichés, neon gradients, 3D scroll gimmicks, rounded pill buttons, and `create-vue` starter green accents. Every element earns its space through structural alignment, high-contrast ink hierarchy, and direct French engineering copy.

**Key Characteristics:**

- Orthogonal zero-radius geometry across all controls, inputs, badges, and plates.
- 1px hairline rules and tonal stock stepping instead of drop shadows.
- A single periwinkle seal accent reserved strictly for status and featured markers.
- Crisp grotesque display typography (`Archivo`) paired with uppercase technical labels (`JetBrains Mono`).
- First-class light and dark plates with zero-flash theme initialization and WCAG AA contrast throughout.

## Colors

An achromatic drafting palette of graphite ink on uncoated stock, paired with a deep-ink dark plate and a single periwinkle seal accent.

### Primary

- **Periwinkle Seal** (`#dcddf3` light / `#262840` dark, paired with `#16181a` light ink / `#e4e6ff` dark ink): Used for the alternance availability seal in the header and mobile drawer, the featured internship badge on project plates, and `::selection` text highlight.

### Semantic Status

- **Alert Crimson** (`#b91c1c` light / `#fca5a5` dark; tint `#fef2f2` light / `#2a181a` dark): Form validation errors (`[aria-invalid="true"]` input borders, `.field-error` text, and `.form-banner.is-error` alert boxes).
- **Confirm Forest** (`#15803d` light / `#86efac` dark; tint `#f0fdf4` light / `#14261c` dark): Successful Formspree submission confirmation banner (`.form-banner.is-success`).

### Neutral (Light Plate)

- **Uncoated Stock** (`#f5f4f6`): Primary page canvas (`--color-bg`) and form input fill, subtly drifted across the viewport via a radial gradient from **Warm Stock Edge** (`#faf6f5`) at top-left to **Cool Stock Edge** (`#eef3ef`) at bottom-right.
- **Plate Surface** (`#ffffff`): Elevated flat surfaces including the portrait frame mat, selected project plate, expanded project dossier, facts table, and contact form container.
- **Recessed Stock** (`#efeff1`): Subtle inset fill for technology stack chips inside an expanded project dossier.
- **Graphite Ink** (`#16181a`): Primary body text, headings, primary button fill, active navigation underline, `:focus-visible` outline (`--color-hairline-strong`), and registration crosshairs.
- **Slate Caption** (`#4a4e54`): Secondary body copy, lead paragraphs, project summaries, metadata labels, and inactive navigation links.
- **Drafting Hairline** (`#c9c7c4`): 1px structural dividers, section borders, inactive button borders, and the 12px portrait stage dot matrix (`--color-dot`).
- **Field Border** (`#6e737b`): High-contrast 1px border for text inputs and textareas to satisfy WCAG AA 3:1 non-text contrast.

### Neutral (Dark Plate)

- **Deep-Ink Stock** (`#141618`): Dark plate canvas (`--color-bg`), drifting subtly from `#19181b` to `#131819`.
- **Dark Plate Surface** (`#1b1e22`): Elevated flat plate fill on dark mode (`--color-surface`), with `#20242a` for recessed stack chips.
- **Chalk Ink** (`#efeee9`): Primary text, strong hairlines, focus rings, and inverted primary button fill on dark mode.
- **Muted Chalk** (`#b4b7bc`): Secondary text, captions, and inactive navigation links on dark mode.
- **Dark Hairline** (`#2d3138`): Structural 1px dividers on dark mode, with `#323740` for the portrait dot matrix and `#787f8a` (**Dark Field Border**) for form inputs.

### Named Rules

**The Single-Accent Seal Rule.** Reserve Periwinkle Seal (`#dcddf3` light / `#262840` dark) exclusively for high-signal status markers - the alternance availability seal, the featured internship badge, and text selection. Every other surface, control, and rule remains achromatic ink on uncoated stock.

## Typography

**Display & Body Font:** `Archivo` (fallback `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`) delivers compact, neo-grotesque authority with tight headline tracking and tabular numerals (`font-variant-numeric: tabular-nums`) enabled globally for aligned dates and indices.

**Label & Control Font:** `JetBrains Mono` (fallback `ui-monospace, SFMono-Regular, Menlo, monospace`) handles all navigation links, section kickers, metadata keys, buttons, chips, and `+` registration marks in wide-tracked uppercase.

### Hierarchy

- **Display** (`h1`, 400 weight, `clamp(2.5rem, 5.2vw, 4.75rem)`, line-height `0.99`, tracking `-0.025em`, `text-wrap: balance`): Hero headline only; light regular weight at large scale keeps the opening plate crisp rather than heavy.
- **Headline** (`h2`, 500 weight, `clamp(1.65rem, 2.6vw, 2.25rem)`, line-height `1.12`, tracking `-0.02em`): Primary section headings (`Projets`, `Compétences`, `À propos`, `Contact`).
- **Title** (`.heading-sm`, 600 weight, `1.25rem`, line-height `1.25`, tracking `-0.01em`): Project plate titles and expanded dossier headers.
- **Body** (`body`, 400 weight, `1.0625rem` / `--text-body`, line-height `1.55`, max measure `68ch`, `text-wrap: pretty`): Default editorial prose, hero lead copy, and form inputs.
- **Body Small** (`--text-sm`, 400 weight, `0.9375rem`, line-height `1.5`): Section subtitles, project summaries, skill labels, metadata values, and inline form status banners.
- **Caption** (`--text-xs`, 400 weight, `0.875rem`, line-height `1.45`): Inline field validation messages and registration crosshair marks.
- **Mono Label** (`.mono-label`, 500 weight, `0.75rem`, line-height `1.3`, tracking `0.13em`, uppercase): Navigation links, availability seal, project indices, architecture layer keys, form labels, and stack chips.
- **Mono Control** (`.btn-primary` / `.btn-secondary`, 500 weight, `0.75rem`, line-height `1.3`, tracking `0.12em`, uppercase): Button labels and primary actions.

## Layout

A single-column stacked plate flow bounded by `.plate-container` (`max-width: 1344px`, fluid horizontal gutter `clamp(1.25rem, 3.5vw, 3rem)`) beneath a sticky `72px` header (`--header-height: 72px`). Anchor targets apply `scroll-margin-top: calc(var(--header-height) + 1.5rem)` so sticky navigation never clips section headings.

- **Spacing Scale:** Built on 7 custom properties from `--space-2xs` (`0.25rem`) through `--space-2xl` (`4.5rem`). Major sections (`Skills`, `About`, `Contact`) use `--space-2xl` (`4.5rem`) vertical rhythm; `Projects` uses `--space-xl` (`3rem`); `Hero` uses fluid `clamp(2rem, 4vw, 3.25rem)` so the featured experiences strip anchors cleanly near the first viewport fold.
- **Breakpoints:**
  - `480px`: Hero primary/secondary buttons switch from full-width stacked to inline wrap; definition rows (`.arch-row`, `.fact-row`) transition from stacked single-column to 2-column label/value rows.
  - `640px`: Hero metadata expands to 3 columns.
  - `900px`: Desktop navigation replaces the mobile drawer; Skills becomes 3 columns; About (`1.15fr 1fr`) and Contact (`0.9fr 1.1fr`) split into 2-column grids with `4rem` gap.
  - `960px`: Hero adopts its asymmetric 2-column grid (`minmax(0, 1.45fr) minmax(300px, 380px)` with `3rem` gap).
  - `1024px`: Featured experiences sit in a 2-column strip over a 3-column projects strip; expanded project dossier splits into 2 columns (`1fr 1.15fr`, `3rem` gap).
  - `1220px`: Availability seal hands off from `.hero-availability` (`<1220px`) to inline `.availability-seal` in the sticky header bar (`≥1220px`); desktop nav spacing widens from `1.25rem` to `2rem`.

## Elevation & Depth

This system uses **zero drop shadows** (`box-shadow` is never applied). Depth is strictly architectural and flat, constructed through:

1. **1px Drafting Hairlines** (`--color-hairline`) separating major sections, table rows, and the grouped experience and project strips.
2. **1px Strong Ink Borders** (`--color-hairline-strong`) framing active states such as the expanded technical dossier and secondary buttons.
3. **Tonal Plate Stepping** from Uncoated Stock (`#f5f4f6`) to Pure Plate Surface (`#ffffff`) for cards, forms, and the portrait mat, plus a fixed subtle radial stock drift (`--color-bg-warm` → `--color-bg` → `--color-bg-cool`).
4. **Surface Scrim** (`rgba(22, 24, 26, 0.45)`) exclusively behind the open mobile navigation drawer.

### Named Rules

**The Flat-Plate Rule.** Never use drop shadows (`box-shadow`) to separate containers. Establish hierarchy solely with 1px hairlines, 1px ink borders on active/expanded plates, and tonal steps between uncoated stock (`#f5f4f6`) and pure plate surface (`#ffffff`).

## Shapes

Every element adheres to strict orthogonal geometry (`border-radius: 0px`).

- **Registration Motifs:** The hero portrait sits inside a `4:5` aspect-ratio `1px` framed mat (`0.5rem` padding) flanked by four `+` monospace corner crosshairs over a `12px × 12px` radial dot-matrix stage (`1px` dots in `--color-dot`).
- **Borders & Dividers:** Structural rules are `1px solid`; active desktop navigation uses a `1.5px` ink underline; focus rings use a crisp `2px solid` outline offset by `3px` (`:focus-visible`).

### Named Rules

**The Zero-Radius Rule.** Keep every interactive control, card, input, badge, and container at strictly `0px` corner radius. Precision comes from crisp orthogonal geometry, 1px rules, and `+` corner registration crosshairs rather than rounded pills or soft corners.

## Components

### Buttons (`.btn-primary`, `.btn-secondary`)

Sharp rectangular ink-inversion controls with `44px` minimum height, `0.75rem 1.5rem` padding, `0px` radius, and `JetBrains Mono` uppercase labels.

- **Primary:** Solid ink fill (`--color-ink`), canvas text (`--color-bg`), `1px solid var(--color-ink)`. On `:hover`, inverts cleanly to transparent background with ink text (`140ms ease`).
- **Secondary:** Transparent fill, ink text, `1px solid var(--color-hairline-strong)`. On `:hover`, fills solid ink with canvas text.
- **Focus & Disabled:** `2px solid var(--color-hairline-strong)` outline with `3px` offset on `:focus-visible`; `opacity: 0.55` and `cursor: not-allowed` when `:disabled`.

### Icon Buttons (`.theme-toggle`, `.menu-toggle`)

Square `44px × 44px` zero-radius header controls with `1px solid var(--color-input-border)` border.

- **Theme Toggle:** Masks `sun.svg` / `moon.svg` (`1.15rem`) in `--color-ink`; on `:hover`, inverts background and border to `--color-ink` and icon to `--color-bg`.
- **Menu Toggle:** Three-bar CSS icon (`18px × 1.5px`) that morphs into an `×` when `is-open`; border darkens to `--color-ink` on `:hover`.

### Navigation & Mobile Drawer (`.site-header`, `.mobile-drawer`)

Sticky `72px` header on `--color-bg` with a `1px` bottom hairline.

- **Desktop Links:** Muted ink (`.mono-label`) transitioning to full ink on `:hover` and `.is-active`, where a `1.5px` bottom ink bar anchors the current section (`IntersectionObserver` + `aria-current="location"`).
- **Mobile Drawer:** Fixed `min(320px, 85vw)` right-hand panel below the header, sliding via `280ms cubic-bezier(0.19, 1, 0.22, 1)`, paired with `inert` when closed, `Escape` key dismissal, focus restoration, and a `48px`-tall hairline-separated link list.

### Availability Seal & Stack Chips (`.availability-seal`, `.stack-item`)

Compact zero-radius monospace tags.

- **Availability Seal:** `0.5rem 0.85rem` padding in Periwinkle Seal (`--color-seal-bg` / `--color-seal-ink`), displayed in the hero (`.hero-availability`) below `1220px`, handing off to the inline header seal (`.availability-seal`) at `≥1220px`, and mirrored at the top of the mobile drawer (`.drawer-seal`).
- **Stack Chips:** `0.35rem 0.65rem` padding on Recessed Stock (`--color-surface-subtle`) with a `1px solid var(--color-hairline)` border inside expanded project dossiers.

### Project Plate & Technical Dossier (`.project-plate`, `.project-dossier`)

The signature interactive component: grouped hairline-divided strips (`Expériences professionnelles` in 2 columns over `Projets techniques` in 3 columns at `≥1024px`, headed by `.mono-label` group titles) of clickable project plates that expand a full-width architectural dossier inline on mobile or beneath the active group on desktop.

- **Project Plate:** Full-height card (`1.5rem 1.25rem` on desktop) with a stretched heading `<button>` showing monospace index, optional source-code indicator (`Code` / `2 dépôts`), type badge (featured experiences highlighted in Periwinkle Seal), title, summary, `·`-delimited 3-item stack preview, and `+ Fiche` / `− Fermer` toggle. Hover tints unselected plates to `--color-surface-subtle` and underlines the action cue; selected plate steps to `--color-surface` with a `2px solid var(--color-ink)` top bar on desktop (and inset `-0.75rem` bleed with `0.75rem` padding on mobile).
- **Technical Dossier:** Full-width `--color-surface` container bordered in `1px solid var(--color-hairline-strong)` with `clamp(1.25rem, 3vw, 2rem)` padding, pairing optional `period · scope` metadata, role, stack chips, and single or multi-repository / demo buttons on the left with a `155px 1fr` hairline-ruled architecture layer table on the right. Dismissible via the close button or `Escape` inside `#projets`, restoring focus to the triggering plate.

### Form Controls & Feedback Banners (`.contact-form`, `input`, `textarea`, `.form-banner`)

Structured French Formspree intake inside a `--color-surface` bordered frame (`clamp(1.25rem, 3vw, 2rem)` padding) with silent `sessionStorage` draft restore and a hidden `_gotcha` honeypot field.

- **Inputs & Textareas:** Full-width `0.75rem 0.875rem` padding, `0px` radius, `--color-bg` fill, `1px solid var(--color-input-border)` border (`textarea` `min-height: 130px`, vertical resize, paired with a monospace `#contact-message-count` counter showing `length / 2000 · min. 10`). Border shifts to `--color-ink` on `:focus` and `--color-error` on `[aria-invalid="true"]`.
- **Feedback:** Inline `0.875rem` `--color-error` field messages, permanently mounted `role="status"` and `role="alert"` live regions (hidden with `.sr-only` when inactive to avoid empty flex gaps), and `1px`-bordered `.form-banner` boxes with a direct email or LinkedIn fallback on error.

### Crosshair Portrait Stage (`.portrait-stage`, `.portrait-frame`)

Signature hero framing: untinted `4:5` portrait (`max-width: 280px`) inside a `0.5rem` `--color-surface` mat with `1px` hairline border, four `+` corner registration crosshairs, and a `12px` dot-matrix backdrop. No overlapping corner stamps or tint overlays.

## Do's and Don'ts

### Do:

- **Do** keep all interactive controls, inputs, badges, and cards at `0px` border-radius with `1px` structural hairlines.
- **Do** preserve `44px × 44px` minimum touch targets and the `2px solid` (`3px` offset) `:focus-visible` outline on every interactive element.
- **Do** restrict Periwinkle Seal (`#dcddf3` light / `#262840` dark) to status seals, featured badges, and text selection.
- **Do** maintain WCAG AA contrast (`≥4.5:1` text, `≥3:1` form borders) across both `:root` light and `[data-theme="dark"]` plates.
- **Do** respect `@media (prefers-reduced-motion: reduce)` by collapsing transitions and disabling smooth scrolling.
- **Do** keep portrait photography untinted and unobstructed inside its crosshair-registered mat.

### Don't:

- **Don't** add `box-shadow` elevation, glassmorphism blur, or neon glow effects to cards, buttons, or headers.
- **Don't** introduce rounded pill shapes, decorative gradients, or legacy `create-vue` green accents.
- **Don't** overlap badges, stamps, or floating bubbles onto the portrait photo corners.
- **Don't** hardcode colors that bypass CSS custom properties in `src/assets/base.css`, or break the zero-flash `<head>` theme script in `index.html`.
- **Don't** render placeholder external links, fake metrics, or fabricated project URLs when config slots in `contents.json` are empty.
