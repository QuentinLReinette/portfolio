<script setup>
import { computed } from 'vue'
import { isSafeUrl } from '@/utils/url'

const props = defineProps({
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

const repoBadge = computed(() => {
  if (Array.isArray(props.project.repos)) {
    const count = props.project.repos.filter((repo) => repo && isSafeUrl(repo.url)).length
    if (count > 1) return `${count} dépôts`
    if (count === 1) return 'Code'
  }
  if (isSafeUrl(props.project.repoUrl)) return 'Code'
  return ''
})
</script>

<template>
  <article class="project-plate" :class="{ 'is-selected': isSelected }">
    <div class="plate-head">
      <div class="plate-meta-left">
        <span class="mono-label plate-index">{{ project.index }}</span>
        <span v-if="repoBadge" class="mono-label plate-repo">{{ repoBadge }}</span>
      </div>
      <span class="mono-label plate-type" :class="{ 'is-featured': project.featured }">
        {{ project.type }}
      </span>
    </div>

    <h4 class="plate-title">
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
    </h4>

    <p class="plate-summary">{{ project.summary }}</p>

    <div class="plate-footer">
      <ul class="plate-stack" aria-label="Technologies principales">
        <li v-for="tech in project.stack.slice(0, 3)" :key="tech" class="mono-label stack-token">
          {{ tech }}
        </li>
        <li v-if="project.stack.length > 3" class="mono-label stack-token">
          +{{ project.stack.length - 3 }}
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
    border-left: 2px solid var(--color-ink);
    margin-inline: -0.75rem;
    padding-inline: 0.75rem;
  }

  &:hover:not(.is-selected) {
    background-color: var(--color-surface-subtle);
  }

  &:hover .plate-action {
    text-decoration: underline;
  }
}

@supports selector(:has(*)) {
  .project-plate:has(.project-trigger:focus-visible) {
    outline: 2px solid var(--color-hairline-strong);
    outline-offset: -2px;
  }

  .project-plate:has(.project-trigger:focus-visible) .project-trigger:focus-visible {
    outline: none;
  }
}

.plate-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem 0.75rem;
}

.plate-meta-left {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.plate-index {
  color: var(--color-ink-muted);
}

.plate-repo {
  padding: 0.15rem 0.45rem;
  border: 1px solid var(--color-hairline);
  color: var(--color-ink);
  white-space: nowrap;
}

.plate-type {
  color: var(--color-ink-muted);
  text-align: right;

  &.is-featured {
    padding: 0.2rem 0.5rem;
    background-color: var(--color-seal-bg);
    color: var(--color-seal-ink);
  }
}

.plate-title {
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.01em;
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
  gap: 0.25rem 0.45rem;
  list-style: none;
  padding: 0;
  min-width: 0;
  color: var(--color-ink-muted);
}

.stack-token {
  white-space: nowrap;

  &:not(:last-child)::after {
    content: '·';
    margin-left: 0.45rem;
    color: var(--color-hairline);
  }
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

    &.is-selected {
      margin-inline: 0;
      padding-inline: 1.25rem;
      border-left: 0;
      border-top: 2px solid var(--color-ink);
      margin-top: -1px;
    }
  }
}
</style>
