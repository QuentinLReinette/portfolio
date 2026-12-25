<script setup>
import contents from '@/assets/contents.json'

const skills = contents.skills

const iconModules = import.meta.glob(
  ['../../assets/icons/*.svg', '!../../assets/icons/sun.svg', '!../../assets/icons/moon.svg'],
  {
    eager: true,
    import: 'default',
  },
)

function resolveIcon(iconName) {
  if (!iconName) return ''
  return iconModules[`../../assets/icons/${iconName}.svg`] || ''
}
</script>

<template>
  <section id="competences" class="skills-section">
    <div class="plate-container">
      <div class="section-header">
        <h2>{{ skills.title }}</h2>
        <p class="section-subtitle">{{ skills.subtitle }}</p>
      </div>

      <div class="skills-columns">
        <div v-for="group in skills.groups" :key="group.name" class="skill-group">
          <h3 class="group-title mono-label">{{ group.name }}</h3>
          <ul class="skill-list">
            <li v-for="item in group.items" :key="item.label" class="skill-item">
              <img
                v-if="resolveIcon(item.icon)"
                :src="resolveIcon(item.icon)"
                alt=""
                aria-hidden="true"
                width="20"
                height="20"
                loading="lazy"
                decoding="async"
                class="skill-icon"
              />
              <span class="skill-name">{{ item.label }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div v-if="skills.secondary?.items?.length" class="skills-secondary">
        <h3 class="secondary-title mono-label">{{ skills.secondary.label }}</h3>
        <ul class="secondary-list">
          <li v-for="item in skills.secondary.items" :key="item.label" class="secondary-item">
            <img
              v-if="resolveIcon(item.icon)"
              :src="resolveIcon(item.icon)"
              alt=""
              aria-hidden="true"
              width="16"
              height="16"
              loading="lazy"
              decoding="async"
              class="secondary-icon"
            />
            <span class="secondary-name">{{ item.label }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills-section {
  border-bottom: 1px solid var(--color-hairline);
  padding-top: var(--space-2xl);
  padding-bottom: var(--space-2xl);
}

.section-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem 2rem;
  margin-bottom: var(--space-lg);
}

.section-subtitle {
  font-size: var(--text-sm);
  color: var(--color-ink-muted);
}

.skills-columns {
  display: grid;
  grid-template-columns: 1fr;
  border-top: 1px solid var(--color-hairline);
}

.skill-group {
  padding-block: 1.5rem;
  border-bottom: 1px solid var(--color-hairline);

  &:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }
}

.group-title {
  color: var(--color-ink-muted);
  margin-bottom: 1rem;
}

.skill-list {
  display: flex;
  flex-direction: column;
  list-style: none;
  padding: 0;
}

.skill-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0;
  border-bottom: 1px solid var(--color-hairline);

  &:last-child {
    border-bottom: 0;
  }
}

.skill-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
  flex-shrink: 0;
}

.skill-name {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-ink);
}

.skills-secondary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 1rem 2.5rem;
  margin-top: var(--space-lg);
  padding-top: 1.25rem;
  border-top: 1px solid var(--color-hairline);
}

.secondary-title {
  color: var(--color-ink-muted);
}

.secondary-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
  list-style: none;
  padding: 0;
}

.secondary-item {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.secondary-icon {
  width: 16px;
  height: 16px;
  object-fit: contain;
  flex-shrink: 0;
}

.secondary-name {
  font-size: var(--text-sm);
  color: var(--color-ink-muted);
}

@media (min-width: 900px) {
  .skills-columns {
    grid-template-columns: repeat(3, 1fr);
  }

  .skill-group {
    padding: 1.75rem 2rem 0;
    border-bottom: 0;
    border-right: 1px solid var(--color-hairline);

    &:first-child {
      padding-left: 0;
    }

    &:last-child {
      border-right: 0;
      padding-right: 0;
    }
  }
}
</style>
