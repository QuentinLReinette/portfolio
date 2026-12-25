<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import contents from '@/assets/contents.json'
import ProjectCard from '@/components/ProjectCard.vue'
import ProjectDossier from '@/components/ProjectDossier.vue'

const projects = contents.projects
const selectedId = ref(null)
const isDesktop = ref(false)
const featuredDossierRef = ref(null)
const secondaryDossierRef = ref(null)
const inlineDossiers = new Map()

function setInlineDossierRef(id, el) {
  if (el) {
    inlineDossiers.set(id, el)
  } else {
    inlineDossiers.delete(id)
  }
}

let mediaQuery = null

const featuredProjects = computed(() => (projects.items || []).filter((item) => item.featured))
const secondaryProjects = computed(() => (projects.items || []).filter((item) => !item.featured))

const selectedFeatured = computed(
  () => featuredProjects.value.find((item) => item.id === selectedId.value) || null,
)
const selectedSecondary = computed(
  () => secondaryProjects.value.find((item) => item.id === selectedId.value) || null,
)

function handleMediaChange(event) {
  isDesktop.value = event.matches
}

function restoreTriggerFocus(projectId) {
  if (!projectId) return
  const trigger = document.getElementById(`trigger-${projectId}`)
  trigger?.focus()
}

function closeDossier(restoreFocus = true) {
  const previousId = selectedId.value
  selectedId.value = null
  if (restoreFocus && previousId) {
    void nextTick(() => restoreTriggerFocus(previousId))
  }
}

async function handleSelect(id) {
  if (selectedId.value === id) {
    closeDossier(false)
    return
  }

  const triggerEl = document.getElementById(`trigger-${id}`)
  const prevTop = triggerEl?.getBoundingClientRect().top

  selectedId.value = id
  await nextTick()

  if (triggerEl && typeof prevTop === 'number') {
    const delta = triggerEl.getBoundingClientRect().top - prevTop
    if (Math.abs(delta) > 1) {
      window.scrollBy({ top: delta, behavior: 'instant' })
    }
  }

  if (isDesktop.value) {
    if (selectedFeatured.value) {
      featuredDossierRef.value?.scrollIntoViewAndFocus()
    } else if (selectedSecondary.value) {
      secondaryDossierRef.value?.scrollIntoViewAndFocus()
    }
  } else {
    inlineDossiers.get(id)?.scrollIntoViewAndFocus()
  }
}

function handleEscape() {
  if (!selectedId.value) return
  if (document.querySelector('main')?.inert) return
  closeDossier(true)
}

onMounted(() => {
  mediaQuery = window.matchMedia('(min-width: 1024px)')
  isDesktop.value = mediaQuery.matches
  mediaQuery.addEventListener('change', handleMediaChange)

  if (isDesktop.value && projects.items?.length) {
    selectedId.value = projects.items[0].id
  }
})

onUnmounted(() => {
  mediaQuery?.removeEventListener('change', handleMediaChange)
})
</script>

<template>
  <section id="projets" class="projects-section" @keydown.escape="handleEscape">
    <div class="plate-container">
      <div class="section-header">
        <h2>{{ projects.title }}</h2>
        <p class="section-subtitle">{{ projects.subtitle }}</p>
      </div>

      <template v-if="projects.items?.length">
        <div v-if="featuredProjects.length" class="projects-group">
          <h3 class="group-heading mono-label">Expériences professionnelles</h3>
          <div class="projects-strip is-featured">
            <div v-for="project in featuredProjects" :key="project.id" class="project-slot">
              <ProjectCard
                :project="project"
                :is-selected="selectedId === project.id"
                @select="handleSelect"
              />
              <ProjectDossier
                v-if="!isDesktop && selectedId === project.id"
                :ref="(el) => setInlineDossierRef(project.id, el)"
                :project="project"
                @close="closeDossier(true)"
              />
            </div>
          </div>

          <ProjectDossier
            v-if="isDesktop && selectedFeatured"
            ref="featuredDossierRef"
            :project="selectedFeatured"
            @close="closeDossier(true)"
          />
        </div>

        <div v-if="secondaryProjects.length" class="projects-group is-secondary-group">
          <h3 class="group-heading mono-label">Projets techniques</h3>
          <div class="projects-strip is-secondary">
            <div v-for="project in secondaryProjects" :key="project.id" class="project-slot">
              <ProjectCard
                :project="project"
                :is-selected="selectedId === project.id"
                @select="handleSelect"
              />
              <ProjectDossier
                v-if="!isDesktop && selectedId === project.id"
                :ref="(el) => setInlineDossierRef(project.id, el)"
                :project="project"
                @close="closeDossier(true)"
              />
            </div>
          </div>

          <ProjectDossier
            v-if="isDesktop && selectedSecondary"
            ref="secondaryDossierRef"
            :project="selectedSecondary"
            @close="closeDossier(true)"
          />
        </div>
      </template>

      <p v-else class="projects-empty">Aucun projet publié pour le moment.</p>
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

.projects-group.is-secondary-group {
  margin-top: var(--space-lg);
}

.group-heading {
  color: var(--color-ink-muted);
  margin-bottom: var(--space-xs);
}

.projects-strip {
  display: grid;
  grid-template-columns: 1fr;
  border-top: 1px solid var(--color-hairline);
}

.project-slot {
  min-width: 0;
}

.projects-empty {
  padding-block: 1.5rem;
  border-top: 1px solid var(--color-hairline);
  color: var(--color-ink-muted);
}

@media (min-width: 1024px) {
  .projects-strip.is-featured {
    grid-template-columns: repeat(2, 1fr);
    border-bottom: 1px solid var(--color-hairline);
  }

  .projects-strip.is-secondary {
    grid-template-columns: repeat(3, 1fr);
    border-top: 1px solid var(--color-hairline);
    border-bottom: 1px solid var(--color-hairline);
  }

  .project-slot {
    display: flex;
  }

  .project-slot :deep(.project-plate) {
    width: 100%;
  }

  .project-slot:last-child :deep(.project-plate) {
    border-right: 0;
  }
}
</style>
