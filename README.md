# Portfolio - Quentin Lucien-Reinette

My personal software developer portfolio, built with **Vue 3** and **Vite** to showcase my projects, skills, and professional journey.

---

## Features

- **Responsive & Modern Design** : Smooth-scroll navigation with a sticky header and a mobile-friendly slide-out menu.
- **Light / Dark Theme Toggle** :
  - Detects system/browser color preference automatically.
  - Manual override toggle (`ThemeToggle.vue`) with custom icons and animations.
  - Persists user preference using `localStorage`.
  - Zero-flash page load (synchronous detection script embedded in the `<head>` of `index.html`).
- **Validated Contact Form** : Native client-side validation with accessible live-region feedback and session draft persistence, connected to Formspree for serverless message delivery.
- **Automated Deployment** : Seamless continuous deployment using GitHub Actions.

---

## Tech Stack

- **Front-end** : Vue 3 (Composition API), Modern CSS (Nesting, Variables, Masks).
- **Tooling** : Vite, ESLint, Prettier, Playwright.
- **Form Validation** : Native client-side validation (`src/utils/contactValidation.js`, `src/utils/contactApi.js`).
- **CI/CD** : GitHub Actions, GitHub Pages.

---

## Running Locally

### Option A: Using Docker (Recommended)

You can run the development environment using Docker Compose without needing Node.js installed locally:

```bash
docker compose up
```

This mounts the workspace directory, installs dependencies, and spins up the Vite development server at `http://localhost:5173`.

### Option B: Using Node.js Locally

Ensure you have Node.js installed.

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Run the development server**:

   ```bash
   npm run dev
   ```

3. **Build for production**:

   ```bash
   npm run build
   ```

4. **Run tests & lint**:

   ```bash
   npm run lint
   npm run test:unit
   npm run test:e2e
   ```
