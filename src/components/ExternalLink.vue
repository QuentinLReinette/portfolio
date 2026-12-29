<script setup>
import { computed } from 'vue'
import { isSafeUrl } from '@/utils/url'

const props = defineProps({
  href: {
    type: String,
    required: true,
  },
})

const safeHref = computed(() => (isSafeUrl(props.href) ? props.href.trim() : null))
</script>

<template>
  <a v-if="safeHref" :href="safeHref" target="_blank" rel="noopener noreferrer">
    <slot /> <span aria-hidden="true">↗</span><span class="sr-only"> (nouvel onglet)</span>
  </a>
  <span v-else><slot /></span>
</template>
