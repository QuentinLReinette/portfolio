<script setup>
import contents from '@/assets/contents.json'

const about = contents.about
</script>

<template>
  <section id="a-propos" tabindex="-1" class="about-section">
    <div class="plate-container about-grid">
      <div class="about-narrative">
        <h2>{{ about.title }}</h2>
        <p v-for="paragraph in about.paragraphs" :key="paragraph" class="about-paragraph">
          {{ paragraph }}
        </p>
      </div>

      <dl class="facts-table">
        <div v-for="fact in about.facts" :key="fact.label" class="kv-row fact-row">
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
  --kv-key-width: 115px;
  border-top: 1px solid var(--color-hairline-strong);
  border-bottom: 1px solid var(--color-hairline);
  background-color: var(--color-surface);
}

.fact-row {
  padding: 1rem 1.25rem;

  dd {
    font-weight: 500;
  }
}

@media (min-width: 900px) {
  .about-grid {
    grid-template-columns: 1.15fr 1fr;
    gap: 4rem;
  }
}
</style>
