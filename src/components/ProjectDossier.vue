<script setup>
import { ref, computed } from 'vue'
import { isSafeUrl } from '@/utils/url'

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
})

defineEmits(['close'])

const rootRef = ref(null)
const headingRef = ref(null)

const safeRepoLinks = computed(() => {
  if (Array.isArray(props.project.repos) && props.project.repos.length > 0) {
    return props.project.repos
      .filter((repo) => repo && isSafeUrl(repo.url))
      .map((repo) => ({
        label: repo.label || 'Code source',
        url: repo.url.trim(),
      }))
  }
  if (isSafeUrl(props.project.repoUrl)) {
    return [{ label: 'Code source', url: props.project.repoUrl.trim() }]
  }
  return []
})

const safeDemoUrl = computed(() =>
  isSafeUrl(props.project.demoUrl) ? props.project.demoUrl.trim() : '',
)

const extraMeta = computed(() =>
  [props.project.period, props.project.scope]
    .map((val) => (typeof val === 'string' ? val.trim() : ''))
    .filter(Boolean)
    .join(' · '),
)

defineExpose({
  scrollIntoViewAndFocus() {
    if (rootRef.value) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      rootRef.value.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'nearest',
      })
    }
    headingRef.value?.focus({ preventScroll: true })
  },
})
</script>

<template>
  <div
    :id="`dossier-${project.id}`"
    ref="rootRef"
    class="project-dossier"
    role="region"
    :aria-label="`Dossier technique : ${project.name}`"
  >
    <div class="dossier-head">
      <div>
        <span class="mono-label dossier-kicker">
          {{ project.index }} / {{ project.type }}
          <template v-if="extraMeta"> · {{ extraMeta }}</template>
        </span>
        <p ref="headingRef" class="dossier-title" tabindex="-1">{{ project.name }}</p>
      </div>
      <button type="button" class="btn-secondary dossier-close" @click="$emit('close')">
        Fermer <span aria-hidden="true">×</span>
      </button>
    </div>

    <div class="dossier-grid">
      <div class="dossier-col">
        <h5 class="mono-label">Rôle &amp; contexte</h5>
        <p>{{ project.role }}</p>

        <h5 class="mono-label stack-heading">Stack complète</h5>
        <ul class="stack-list">
          <li v-for="tech in project.stack" :key="tech" class="mono-label stack-item">
            {{ tech }}
          </li>
        </ul>

        <div v-if="safeRepoLinks.length || safeDemoUrl" class="dossier-links">
          <a
            v-for="repo in safeRepoLinks"
            :key="repo.url"
            :href="repo.url"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary"
          >
            {{ repo.label }} <span aria-hidden="true">↗</span>
            <span class="sr-only"> (nouvel onglet)</span>
          </a>
          <a
            v-if="safeDemoUrl"
            :href="safeDemoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-secondary"
          >
            Démo en ligne <span aria-hidden="true">↗</span>
            <span class="sr-only"> (nouvel onglet)</span>
          </a>
        </div>
        <p v-else-if="project.codeNote" class="mono-label dossier-code-note">
          {{ project.codeNote }}
        </p>
      </div>

      <div class="dossier-col">
        <h5 class="mono-label">Architecture</h5>
        <dl class="arch-list">
          <div v-for="entry in project.architecture" :key="entry.layer" class="arch-row">
            <dt class="mono-label">{{ entry.layer }}</dt>
            <dd>{{ entry.detail }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</template>

<style scoped>
.project-dossier {
  margin-block: var(--space-md) var(--space-lg);
  padding: clamp(1.25rem, 3vw, 2rem);
  background-color: var(--color-surface);
  border: 1px solid var(--color-hairline-strong);
  scroll-margin-top: calc(var(--header-height) + 1rem);
}

.dossier-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--color-hairline);
}

.dossier-kicker {
  display: block;
  color: var(--color-ink-muted);
  margin-bottom: 0.35rem;
}

.dossier-title {
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.01em;
}

.dossier-close {
  padding: 0.5rem 1rem;
}

.dossier-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  padding-top: 1.5rem;
}

.dossier-col {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-width: 0;

  h5 {
    color: var(--color-ink-muted);
  }

  p {
    color: var(--color-ink);
    overflow-wrap: break-word;
  }
}

.stack-heading {
  margin-top: 0.75rem;
}

.stack-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
}

.stack-item {
  padding: 0.35rem 0.65rem;
  border: 1px solid var(--color-hairline);
  background-color: var(--color-surface-subtle);
  color: var(--color-ink);
}

.dossier-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.75rem;
}

.dossier-code-note {
  margin-top: 0.75rem;
  color: var(--color-ink-muted);
}

.arch-list {
  display: flex;
  flex-direction: column;
}

.arch-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.35rem;
  padding-block: 0.75rem;
  border-bottom: 1px solid var(--color-hairline);

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }

  dt {
    color: var(--color-ink-muted);
    padding-top: 0.15rem;
  }

  dd {
    min-width: 0;
    font-size: var(--text-sm);
    color: var(--color-ink);
    overflow-wrap: break-word;
  }
}

@media (min-width: 480px) {
  .arch-row {
    grid-template-columns: 155px 1fr;
    gap: 1rem;
  }
}

@media (min-width: 1024px) {
  .project-dossier {
    margin-block: var(--space-lg) 0;
  }

  .dossier-grid {
    grid-template-columns: 1fr 1.15fr;
    gap: 3rem;
  }
}
</style>
