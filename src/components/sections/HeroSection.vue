<script setup>
import { computed } from 'vue'
import contents from '@/assets/contents.json'
import profileImage from '@/assets/photo.webp'
import { isSafeUrl } from '@/utils/url'

const hero = contents.hero
const profile = contents.profile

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
  <section id="accueil" class="hero-section">
    <div class="plate-container hero-grid">
      <div class="hero-copy">
        <h1>{{ hero.headline }}</h1>
        <p class="hero-availability mono-label">{{ profile.availability }}</p>
        <p class="hero-lead">{{ hero.lead }}</p>

        <div class="hero-actions">
          <a href="#contact" class="btn-primary">{{ hero.primaryCta }}</a>
          <a href="#projets" class="btn-secondary">{{ hero.secondaryCta }}</a>

          <div v-if="externalLinks.length > 0" class="hero-external">
            <a
              v-for="link in externalLinks"
              :key="link.label"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              class="external-link mono-label"
            >
              {{ link.label }} <span aria-hidden="true">↗</span>
              <span class="sr-only"> (nouvel onglet)</span>
            </a>
          </div>
        </div>

        <dl class="hero-meta">
          <div v-for="item in hero.meta" :key="item.label" class="meta-cell">
            <dt class="mono-label">{{ item.label }}</dt>
            <dd>{{ item.value }}</dd>
          </div>
        </dl>
      </div>

      <div class="portrait-stage">
        <div class="portrait-frame">
          <span class="crosshair crosshair-tl" aria-hidden="true">+</span>
          <span class="crosshair crosshair-tr" aria-hidden="true">+</span>
          <span class="crosshair crosshair-bl" aria-hidden="true">+</span>
          <span class="crosshair crosshair-br" aria-hidden="true">+</span>
          <img
            :src="profileImage"
            :alt="hero.portraitAlt"
            width="280"
            height="350"
            fetchpriority="high"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  border-bottom: 1px solid var(--color-hairline);
  padding-block: clamp(2rem, 4vw, 3.25rem);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: center;
}

.hero-copy {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-width: 0;
}

.hero-availability {
  display: inline-block;
  align-self: flex-start;
  padding: 0.45rem 0.8rem;
  background-color: var(--color-seal-bg);
  color: var(--color-seal-ink);
}

.hero-lead {
  font-size: var(--text-body);
  color: var(--color-ink-muted);
  max-width: 60ch;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.875rem;
}

@media (max-width: 479px) {
  .hero-actions :deep(.btn-primary),
  .hero-actions :deep(.btn-secondary) {
    width: 100%;
  }
}

.hero-external {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem;
  margin-left: 0;
}

.external-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--color-ink);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

.hero-meta {
  display: grid;
  grid-template-columns: 1fr;
  border-top: 1px solid var(--color-hairline);
  padding-top: 1.25rem;
  gap: 1rem;
}

.meta-cell {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;

  dt {
    color: var(--color-ink-muted);
  }

  dd {
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--color-ink);
  }
}

.portrait-stage {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1.5rem;
  background-image: radial-gradient(var(--color-dot) 1px, transparent 1px);
  background-size: 12px 12px;
}

.portrait-frame {
  position: relative;
  width: min(280px, 100%);
  aspect-ratio: 4 / 5;
  padding: 0.5rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-hairline);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    display: block;
  }
}

.crosshair {
  position: absolute;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  line-height: 1;
  color: var(--color-ink);
  user-select: none;
}

.crosshair-tl {
  top: -0.8rem;
  left: -0.75rem;
}

.crosshair-tr {
  top: -0.8rem;
  right: -0.75rem;
}

.crosshair-bl {
  bottom: -0.8rem;
  left: -0.75rem;
}

.crosshair-br {
  bottom: -0.8rem;
  right: -0.75rem;
}

@media (min-width: 640px) {
  .hero-external {
    margin-left: 0.5rem;
  }

  .hero-meta {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
  }
}

@media (min-width: 960px) {
  .hero-grid {
    grid-template-columns: minmax(0, 1.45fr) minmax(300px, 380px);
    gap: 3rem;
  }
}

@media (min-width: 1120px) {
  .hero-availability {
    display: none;
  }
}
</style>
