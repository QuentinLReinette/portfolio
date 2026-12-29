<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import contents from '@/assets/contents.json'
import ProjectCard from '@/components/ProjectCard.vue'
import ProjectDossier from '@/components/ProjectDossier.vue'

const projects = contents.projects
const allItems = projects.items || []
const projectGroups = [
  {
    key: 'featured',
    heading: 'Expériences professionnelles',
    groupClass: '',
    stripClass: 'is-featured',
    items: allItems.filter((item) => item.featured),
  },
  {
    key: 'secondary',
    heading: 'Projets techniques',
    groupClass: 'is-secondary-group',
    stripClass: 'is-secondary',
    items: allItems.filter((item) => !item.featured),
  },
].filter((group) => group.items.length > 0)

const isDesktop = ref(
  typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches,
)
const selectedId = ref(
  isDesktop.value && projectGroups[0]?.items[0] ? projectGroups[0].items[0].id : null,
)
const desktopDossiers = new Map()
const inlineDossiers = new Map()

function setDesktopDossierRef(key, el) {
  if (el) {
    desktopDossiers.set(key, el)
  } else {
    desktopDossiers.delete(key)
  }
}

function setInlineDossierRef(id, el) {
  if (el) {
    inlineDossiers.set(id, el)
  } else {
    inlineDossiers.delete(id)
  }
}

const selectedByGroup = computed(() =>
  Object.fromEntries(
    projectGroups.map((group) => [
      group.key,
      group.items.find((item) => item.id === selectedId.value) || null,
    ]),
  ),
)

let mediaQuery = null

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
  if (selectedId.value !== id) return

  if (triggerEl && typeof prevTop === 'number') {
    const delta = triggerEl.getBoundingClientRect().top - prevTop
    if (Math.abs(delta) > 1) {
      window.scrollBy({ top: delta, behavior: 'instant' })
    }
  }

  if (isDesktop.value) {
    const ownerGroup = projectGroups.find((group) => group.items.some((item) => item.id === id))
    if (ownerGroup) {
      desktopDossiers.get(ownerGroup.key)?.scrollIntoViewAndFocus()
    }
  } else {
    inlineDossiers.get(id)?.scrollIntoViewAndFocus()
  }
}

function handleEscape() {
  if (!selectedId.value) return
  closeDossier(true)
}

onMounted(() => {
  mediaQuery = window.matchMedia('(min-width: 1024px)')
  isDesktop.value = mediaQuery.matches
  mediaQuery.addEventListener('change', handleMediaChange)
})

onUnmounted(() => {
  mediaQuery?.removeEventListener('change', handleMediaChange)
  inlineDossiers.clear()
  desktopDossiers.clear()
})
</script>

<template>
  <section id="projets" tabindex="-1" class="projects-section" @keydown.escape="handleEscape">
    <div class="plate-container">
      <div class="section-header">
        <h2>{{ projects.title }}</h2>
        <p class="section-subtitle">{{ projects.subtitle }}</p>
      </div>

      <template v-if="projectGroups.length">
        <div
          v-for="group in projectGroups"
          :key="group.key"
          class="projects-group"
          :class="group.groupClass"
        >
          <h3 class="group-heading mono-label">{{ group.heading }}</h3>
          <div class="projects-strip" :class="group.stripClass">
            <div v-for="project in group.items" :key="project.id" class="project-slot">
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
            v-if="isDesktop && selectedByGroup[group.key]"
            :ref="(el) => setDesktopDossierRef(group.key, el)"
            :project="selectedByGroup[group.key]"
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
  margin-bottom: var(--space-md);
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
    border-bottom: 1px solid var(--color-hairline);
  }

  .project-slot {
    display: flex;
  }

  .project-slot :deep(.project-plate) {
    width: 100%;
  }

  .project-slot:last-child :deep(.project-plate),
  .projects-strip.is-featured .project-slot:nth-child(2n) :deep(.project-plate),
  .projects-strip.is-secondary .project-slot:nth-child(3n) :deep(.project-plate) {
    border-right: 0;
  }
}
</style>
