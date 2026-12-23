<script setup>
defineProps({
  project: {
    type: Object,
    required: true,
  },
  isSelected: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['select'])
</script>

<template>
  <article class="project-plate" :class="{ 'is-selected': isSelected }">
    <button
      type="button"
      class="project-trigger"
      :aria-expanded="isSelected"
      :aria-controls="`dossier-${project.id}`"
      @click="$emit('select', project.id)"
    >
      <div class="plate-head">
        <span class="mono-label plate-index">{{ project.index }}</span>
        <span class="mono-label plate-type" :class="{ 'is-featured': project.featured }">
          {{ project.type }}
        </span>
      </div>

      <h3 class="plate-title">{{ project.name }}</h3>
      <p class="plate-summary">{{ project.summary }}</p>

      <div class="plate-footer">
        <span class="mono-label plate-stack">{{ project.stack.slice(0, 3).join(' · ') }}</span>
        <span class="mono-label plate-action">
          {{ isSelected ? '− Fermer' : '+ Fiche' }}
        </span>
      </div>
    </button>
  </article>
</template>

<style scoped>
.project-plate {
  display: flex;
  flex-direction: column;
  min-width: 0;
  border-bottom: 1px solid var(--color-hairline);
  transition: background-color var(--duration-fast) ease;

  &.is-selected {
    background-color: var(--color-surface);
  }
}

.project-trigger {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.875rem;
  width: 100%;
  height: 100%;
  padding: 1.5rem 0;
  text-align: left;
  background: transparent;
  border: 0;
  cursor: pointer;

  &:hover .plate-action {
    text-decoration: underline;
  }
}

.plate-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.plate-index {
  color: var(--color-ink-muted);
}

.plate-type {
  color: var(--color-ink-muted);

  &.is-featured {
    padding: 0.2rem 0.5rem;
    background-color: var(--color-seal-bg);
    color: var(--color-seal-ink);
  }
}

.plate-title {
  color: var(--color-ink);
  overflow-wrap: break-word;
}

.plate-summary {
  font-size: var(--text-sm);
  line-height: 1.5;
  color: var(--color-ink-muted);
  margin-bottom: auto;
  overflow-wrap: break-word;
}

.plate-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.875rem;
  border-top: 1px solid var(--color-hairline);
}

.plate-stack {
  min-width: 0;
  overflow-wrap: break-word;
  color: var(--color-ink-muted);
}

.plate-action {
  color: var(--color-ink);
  white-space: nowrap;
}

@media (min-width: 1024px) {
  .project-plate {
    border-bottom: 0;
    border-right: 1px solid var(--color-hairline);

    &:last-child {
      border-right: 0;
    }
  }

  .project-trigger {
    padding: 1.5rem 1.35rem;
  }

  .project-plate:first-child .project-trigger {
    padding-left: 0;
  }

  .project-plate:last-child .project-trigger {
    padding-right: 0;
  }

  .project-plate.is-selected .project-trigger {
    padding-inline: 1.35rem;
  }
}
</style>
