<script setup>
defineProps({
  href: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <a :href="href" target="_blank" rel="noopener noreferrer">
    <slot /> <span aria-hidden="true">↗</span><span class="sr-only"> (nouvel onglet)</span>
  </a>
</template>
