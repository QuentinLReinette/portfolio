<template>
  <article class="project-card">
    <h3>
      <slot name="title"></slot>
    </h3>
    <p>
      <slot name="description"></slot>
    </p>
    <a>
      <slot name="link"></slot>
    </a>
  </article>
</template>

<script setup>

</script>

<style>
.project-card {
  text-align: left;
  border-radius: 20px;
  border: 1px solid var(--color-border);
  padding: 1.5rem;
  background-color: var(--color-background-soft);
  transition: transform 0.3s ease;

  &:hover{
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
