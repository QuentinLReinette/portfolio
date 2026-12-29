<script setup>
import contents from '@/assets/contents.json'
import { getProfileExternalLinks } from '@/utils/url'

const profile = contents.profile
const currentYear = new Date().getFullYear()
const externalLinks = getProfileExternalLinks(profile.links)
</script>

<template>
  <footer class="site-footer">
    <div class="plate-container footer-inner">
      <div class="footer-identity mono-label">
        <span>© {{ currentYear }} {{ profile.name }}</span>
        <span class="divider" aria-hidden="true">/</span>
        <span>{{ profile.location }}</span>
      </div>

      <div class="footer-links no-print">
        <a
          v-for="link in externalLinks"
          :key="link.label"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          class="footer-link text-link mono-label"
        >
          {{ link.label }} <span aria-hidden="true">↗</span>
          <span class="sr-only"> (nouvel onglet)</span>
        </a>
        <a href="#accueil" class="footer-link text-link mono-label">
          Haut de page <span aria-hidden="true">↑</span>
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--color-hairline);
  margin-top: var(--space-2xl);
  padding-block: 1.75rem;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2rem;
}

.footer-identity {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  color: var(--color-ink-muted);
}

.divider {
  color: var(--color-hairline);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
}
</style>
