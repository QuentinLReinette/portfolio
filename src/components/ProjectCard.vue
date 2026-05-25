<template>
  <article class="project-card">
    <h3>
      <slot name="title"></slot>
    </h3>
    <p>
      <slot name="description"></slot>
    </p>
    <a v-if="link" :href="link" target="_blank" rel="noopener">
      <slot name="link"></slot>
    </a>
  </article>
</template>

<script setup>
defineProps({
  link: String,
})
</script>

<style>
.project-card {
  text-align: left;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  padding: var(--space-md);
  background-color: var(--color-background-soft);
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }

  h3,
  p {
    margin-bottom: 1rem;
  }

  h3 {
    color: var(--color-heading);
  }
}
</style>
