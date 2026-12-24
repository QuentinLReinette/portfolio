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
    <div class="plate-head">
      <span class="mono-label plate-index">{{ project.index }}</span>
      <span class="mono-label plate-type" :class="{ 'is-featured': project.featured }">
        {{ project.type }}
      </span>
    </div>

    <h3 class="plate-title">
      <button
        :id="`trigger-${project.id}`"
        type="button"
        class="project-trigger"
        :aria-expanded="isSelected"
        :aria-controls="isSelected ? `dossier-${project.id}` : undefined"
        @click="$emit('select', project.id)"
      >
        {{ project.name }}
      </button>
    </h3>

    <p class="plate-summary">{{ project.summary }}</p>

    <div class="plate-footer">
      <ul class="plate-stack" aria-label="Technologies principales">
        <li v-for="tech in project.stack.slice(0, 3)" :key="tech" class="mono-label stack-token">
          {{ tech }}
        </li>
      </ul>
      <span class="mono-label plate-action" aria-hidden="true">
        {{ isSelected ? '− Fermer' : '+ Fiche' }}
      </span>
    </div>
  </article>
</template>

<style scoped>
.project-plate {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.875rem;
  min-width: 0;
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--color-hairline);
  transition: background-color var(--duration-fast) ease;

  &.is-selected {
    background-color: var(--color-surface);
  }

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

.project-trigger {
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
  }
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
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.875rem;
  border-top: 1px solid var(--color-hairline);
}

.plate-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.65rem;
  list-style: none;
  padding: 0;
  min-width: 0;
  color: var(--color-ink-muted);
}

.stack-token {
  white-space: nowrap;
}

.plate-action {
  color: var(--color-ink);
  white-space: nowrap;
  flex-shrink: 0;
}

@media (min-width: 1024px) {
  .project-plate {
    height: 100%;
    padding: 1.5rem 1.25rem;
    border-bottom: 0;
    border-right: 1px solid var(--color-hairline);

    &:last-child {
      border-right: 0;
    }

    &.is-selected {
      border-top: 2px solid var(--color-ink);
      margin-top: -1px;
    }
  }
}
</style>
