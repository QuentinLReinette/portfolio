<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import contents from '@/assets/contents.json'
import ProjectCard from '@/components/ProjectCard.vue'
import { isSafeUrl } from '@/utils/url'

const projects = contents.projects
const selectedId = ref(null)
const dossierRef = ref(null)
const dossierHeadingRef = ref(null)

const selectedProject = computed(
  () => (projects.items || []).find((item) => item.id === selectedId.value) || null,
)

const safeRepoUrl = computed(() =>
  selectedProject.value && isSafeUrl(selectedProject.value.repoUrl)
    ? selectedProject.value.repoUrl.trim()
    : '',
)

const safeDemoUrl = computed(() =>
  selectedProject.value && isSafeUrl(selectedProject.value.demoUrl)
    ? selectedProject.value.demoUrl.trim()
    : '',
)

function restoreTriggerFocus(projectId) {
  if (!projectId) return
  const trigger = document.getElementById(`trigger-${projectId}`)
  trigger?.focus()
}

function closeDossier(restoreFocus = true) {
  const previousId = selectedId.value
  selectedId.value = null
  if (restoreFocus && previousId) {
    nextTick(() => restoreTriggerFocus(previousId))
  }
}

async function handleSelect(id) {
  if (selectedId.value === id) {
    closeDossier(false)
    return
  }

  selectedId.value = id
  await nextTick()

  if (dossierRef.value) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    dossierRef.value.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'nearest',
    })
  }
  dossierHeadingRef.value?.focus({ preventScroll: true })
}

function handleKeydown(event) {
  if (event.key === 'Escape' && selectedId.value) {
    closeDossier(true)
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  if (window.innerWidth >= 1024 && projects.items?.length) {
    selectedId.value = projects.items[0].id
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <section id="projets" class="projects-section">
    <div class="plate-container">
      <div class="section-header">
        <h2>{{ projects.title }}</h2>
        <p class="section-subtitle">{{ projects.subtitle }}</p>
      </div>

      <div v-if="projects.items?.length" class="projects-strip">
        <ProjectCard
          v-for="project in projects.items"
          :key="project.id"
          :project="project"
          :is-selected="selectedId === project.id"
          @select="handleSelect"
        />
      </div>
      <p v-else class="projects-empty">Aucun projet publié pour le moment.</p>

      <div
        v-if="selectedProject"
        :id="`dossier-${selectedProject.id}`"
        ref="dossierRef"
        class="project-dossier"
        role="region"
        :aria-label="`Dossier technique : ${selectedProject.name}`"
      >
        <div class="dossier-head">
          <div>
            <span class="mono-label dossier-kicker">
              {{ selectedProject.index }} / {{ selectedProject.type }}
            </span>
            <h3 ref="dossierHeadingRef" tabindex="-1">{{ selectedProject.name }}</h3>
          </div>
          <button type="button" class="btn-secondary dossier-close" @click="closeDossier(true)">
            Fermer ×
          </button>
        </div>

        <div class="dossier-grid">
          <div class="dossier-col">
            <h4 class="mono-label">Rôle &amp; contexte</h4>
            <p>{{ selectedProject.role }}</p>

            <h4 class="mono-label stack-heading">Stack complète</h4>
            <ul class="stack-list">
              <li v-for="tech in selectedProject.stack" :key="tech" class="mono-label stack-item">
                {{ tech }}
              </li>
            </ul>

            <div v-if="safeRepoUrl || safeDemoUrl" class="dossier-links">
              <a
                v-if="safeRepoUrl"
                :href="safeRepoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-primary"
              >
                Code source ↗
              </a>
              <a
                v-if="safeDemoUrl"
                :href="safeDemoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary"
              >
                Démo en ligne ↗
              </a>
            </div>
          </div>

          <div class="dossier-col">
            <h4 class="mono-label">Architecture</h4>
            <dl class="arch-list">
              <div
                v-for="entry in selectedProject.architecture"
                :key="entry.layer"
                class="arch-row"
              >
                <dt class="mono-label">{{ entry.layer }}</dt>
                <dd>{{ entry.detail }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects-section {
  border-bottom: 1px solid var(--color-hairline);
  padding-top: var(--space-xl);
  padding-bottom: var(--space-xl);
}

.section-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem 2rem;
  margin-bottom: var(--space-md);
}

.section-subtitle {
  font-size: var(--text-sm);
  color: var(--color-ink-muted);
}

.projects-strip {
  display: grid;
  grid-template-columns: 1fr;
  border-top: 1px solid var(--color-hairline);
}

.projects-empty {
  padding-block: 1.5rem;
  border-top: 1px solid var(--color-hairline);
  color: var(--color-ink-muted);
}

.project-dossier {
  margin-top: var(--space-lg);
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

  h4 {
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
    grid-template-columns: 120px 1fr;
    gap: 1rem;
  }
}

@media (min-width: 640px) {
  .projects-strip {
    grid-template-columns: repeat(2, 1fr);
    gap: 0 2rem;
  }
}

@media (min-width: 1024px) {
  .projects-strip {
    grid-template-columns: repeat(4, 1fr);
    gap: 0;
  }

  .dossier-grid {
    grid-template-columns: 1fr 1.15fr;
    gap: 3rem;
  }
}
</style>
