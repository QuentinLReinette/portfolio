<!-- SEED: established with the user before implementation; re-run /impeccable document once there's code to capture the actual tokens and components. -->
---
name: Quentin Lucien-Reinette Portfolio
description: Software engineering apprenticeship portfolio and technical showcase
---

# Design System: Quentin Lucien-Reinette Portfolio

## Overview

**Creative North Star: "The Pragmatic Workbench"**

The design strips away decorative software developer clichés—such as simulated IDE breadcrumbs, faux terminal syntax, and ornamental scanlines—in favor of a high-density, legible engineering showcase. It presents Quentin as a grounded, capable fullstack engineer with real systems depth. Every surface and typographic choice exists to accelerate evaluation by technical recruiters and engineering managers.

The interface balances calm, structured restraint with immediate visual proof. Rather than isolating the candidate's portrait in an empty column, the layout anchors both identity and the narrative biography in a sticky desktop rail, leaving the main canvas completely dedicated to commercial experience, self-hosted infrastructure, and validated codebases.

**Key Characteristics:**
- **Zero Cosmetic Chrome:** No simulated file paths, terminal headers, or decorative syntax slashes.
- **Asymmetric Desktop Balance:** The sticky left rail pairs identity with the "About" narrative, keeping vertical density balanced alongside the scrolling project canvas.
- **Immediate Mobile Conversion:** A dedicated resume download button remains accessible in the mobile sticky header at all times without requiring a drawer tap.
- **High-Contrast Dark Canvas:** Deep slate surfaces with crisp borders and verified WCAG AA contrast (≥ 4.5:1) across all text levels.

## Colors

The palette relies on deep, cool slate tones with a single semantic emerald green accent reserved strictly for live availability and primary conversion.

### Primary
- **Emerald Accent** (`#10b981`): Reserved exclusively for the live availability indicator and primary action states. Does not appear on arbitrary decorative elements.

### Neutral
- **Canvas Navy** (`#0b0f19`): Deep midnight background providing maximum contrast for text and elevated cards.
- **Surface Slate** (`#161f30`): Elevated card and container background offering subtle separation without drop shadows.
- **Surface Hover** (`#1e293b`): Interactive container hover fill.
- **Structural Border** (`#2d3a4f`): Solid, crisp borders defining card boundaries and vertical dividers. Replaces low-contrast translucent hairlines.
- **Text Primary** (`#f8fafc`): Crisp off-white for headings, card titles, and active labels.
- **Text Secondary** (`#94a3b8`): Slate-400 for body copy, project descriptions, and metadata. Fully compliant with WCAG AA on `#0b0f19` and `#161f30`.

### Named Rules
**The Single Accent Rule.** Emerald green is used solely for the availability status dot and primary conversion highlights. Secondary buttons, tags, and navigation use neutral slate fills.

## Typography

**Display / Body Font:** Clean modern sans-serif (e.g. system UI / Inter / Plus Jakarta Sans).  
**Code / Data Font:** Workhorse monospace (e.g. JetBrains Mono / Fira Code / monospace fallback).

**Character:** Calm, modern, and technical without resembling an artificial code editor. Monospace is restricted strictly to dates, tech stack tags, and technical metadata.

### Hierarchy
- **Headline** (Bold, ~1.75rem – 2.25rem, 1.2): Candidate name and section headings.
- **Title** (Semi-bold, ~1.125rem – 1.25rem, 1.3): Project names and professional experience roles.
- **Body** (Regular, 0.9375rem – 1rem, 1.6, max 68ch): Biography narrative and role summaries.
- **Metadata / Tag** (Monospace, Medium, 0.75rem – 0.8125rem, 1.4): Timeframes, technical stack badges, and status labels.

### Named Rules
**The No-Faux-Syntax Rule.** Section headers use clean human titles ("Expérience", "Projets", "Compétences"). Monospace prefix syntax (`01 //`, `/* 02 */`) is prohibited.

## Layout

The screen divides asymmetrically on desktop to eliminate unused whitespace while maintaining instant access to identity and narrative:

- **Desktop (≥ 1024px):**
  - **Left Rail (~32% width, sticky):** Anchors the circular portrait, full name, role title, availability badge, complete "About" narrative biography, primary CV download button, social links (GitHub, LinkedIn, Email), and footer theme toggle with location.
  - **Right Canvas (~68% width, scrolling):** A wide scrolling column structured with consistent vertical rhythm:
    1. **Professional Experience:** Full-width card highlighting the Le Geai éditions internship.
    2. **Technical Projects:** Two-column grid of balanced project cards (Go forum, React Native app, homelab, Unreal Engine).
    3. **Skills:** Three category groups pairing technology SVG icons with crisp text labels.
    4. **Contact:** Compact validated contact form.
- **Mobile (< 1024px):**
  - **Sticky Top Bar:** Compact brand mark, live emerald availability indicator, **direct one-tap CV button**, and navigation drawer toggle.
  - **Canvas:** Linear stack in logical reading order: Identity & Bio → Experience → Projects → Skills → Contact.

## Elevation & Depth

Surfaces rely entirely on flat tonal layering and crisp structural borders.

### Named Rules
**The Border-Over-Shadow Rule.** Depth is created through surface contrast (`#161f30` against `#0b0f19`) and solid `#2d3a4f` 1px borders. Heavy, blurry drop shadows are omitted entirely.

## Shapes

- **Containers & Cards:** 8px radius (`border-radius: 8px`).
- **Pills & Badges:** Full pill radius (`border-radius: 9999px`) for the availability indicator and technology badges.
- **Buttons:** 6px radius (`border-radius: 6px`) with crisp 1px borders.

## Do's and Don'ts

### Do:
- **Do** keep the CV download button accessible on mobile directly from the sticky header in a single tap.
- **Do** place the "About" biography in the sticky left rail on desktop to balance vertical scroll height.
- **Do** pair every skill icon with an explicit, readable text label.
- **Do** maintain a minimum contrast ratio of 4.5:1 (WCAG AA) for all secondary text against the canvas.
- **Do** highlight the Le Geai éditions internship in a dedicated, prominent full-width card.

### Don't:
- **Don't** add top utility bars, simulated breadcrumb trails (`quentinlucien.dev / docs / portfolio`), or window control dots.
- **Don't** prepend monospace slashes or numbers (`01 //`, `02 //`) to section titles.
- **Don't** hide the primary CV download button inside a mobile drawer menu.
- **Don't** use low-contrast translucent borders that vanish on uncalibrated screens.
