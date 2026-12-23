<script setup>
import contents from '@/assets/contents.json'

const about = contents.about
</script>

<template>
  <section id="a-propos" class="about-section">
    <div class="plate-container about-grid">
      <div class="about-narrative">
        <h2>{{ about.title }}</h2>
        <p v-for="paragraph in about.paragraphs" :key="paragraph" class="about-paragraph">
          {{ paragraph }}
        </p>
      </div>

      <dl class="facts-table">
        <div v-for="fact in about.facts" :key="fact.label" class="fact-row">
          <dt class="mono-label">{{ fact.label }}</dt>
          <dd>{{ fact.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  border-bottom: 1px solid var(--color-hairline);
  padding-top: var(--space-2xl);
  padding-bottom: var(--space-2xl);
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: start;
}

.about-narrative {
  display: flex;
  flex-direction: column;
  gap: 1.125rem;
}

.about-paragraph {
  color: var(--color-ink-muted);
  font-size: var(--text-body);
  line-height: 1.65;
}

.facts-table {
  border-top: 1px solid var(--color-hairline-strong);
  border-bottom: 1px solid var(--color-hairline);
  background-color: var(--color-surface);
}

.fact-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.35rem;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--color-hairline);

  &:last-child {
    border-bottom: 0;
  }

  dt {
    color: var(--color-ink-muted);
    padding-top: 0.15rem;
  }

  dd {
    min-width: 0;
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--color-ink);
    overflow-wrap: break-word;
  }
}

@media (min-width: 480px) {
  .fact-row {
    grid-template-columns: 115px 1fr;
    gap: 1rem;
  }
}

@media (min-width: 900px) {
  .about-grid {
    grid-template-columns: 1.15fr 1fr;
    gap: 4rem;
  }
}
</style>
