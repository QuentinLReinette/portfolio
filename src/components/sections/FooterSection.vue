<script setup>
import { computed } from 'vue'
import contents from '@/assets/contents.json'

const profile = contents.profile
const currentYear = new Date().getFullYear()

function isSafeUrl(url) {
  if (typeof url !== 'string') return false
  const trimmed = url.trim()
  return trimmed.startsWith('https://') || trimmed.startsWith('http://') || trimmed.startsWith('/')
}

const externalLinks = computed(() => {
  const { github, linkedin, cv } = profile.links || {}
  return [
    isSafeUrl(github) ? { label: 'GitHub', href: github.trim() } : null,
    isSafeUrl(linkedin) ? { label: 'LinkedIn', href: linkedin.trim() } : null,
    isSafeUrl(cv) ? { label: 'CV (PDF)', href: cv.trim() } : null,
  ].filter(Boolean)
})
</script>

<template>
  <footer class="site-footer">
    <div class="plate-container footer-inner">
      <div class="footer-identity mono-label">
        <span>© {{ currentYear }} {{ profile.name }}</span>
        <span class="divider" aria-hidden="true">/</span>
        <span>{{ profile.location }}</span>
      </div>

      <div class="footer-links">
        <a
          v-for="link in externalLinks"
          :key="link.label"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          class="footer-link mono-label"
        >
          {{ link.label }} ↗
        </a>
        <a href="#accueil" class="footer-link mono-label">Haut de page ↑</a>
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

.footer-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--color-ink);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}
</style>
