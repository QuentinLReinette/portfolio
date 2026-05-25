<template>
  <button
    class="theme-toggle"
    @click="toggleTheme"
    :aria-label="'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode'"
  >
    <span class="theme-toggle-icon" :class="theme === 'dark' ? 'sun' : 'moon'"></span>
  </button>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const theme = ref('light')

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', theme.value)
  localStorage.setItem('theme', theme.value)
}

onMounted(() => {
  theme.value = document.documentElement.getAttribute('data-theme') || 'light'
})
</script>

<style>
.theme-toggle {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  transition: background-color 0.3s;

  &:hover {
    background-color: var(--color-background-soft);

    .theme-toggle-icon {
      background-color: var(--color-primary);
      transform: rotate(30deg);
    }
  }

  .theme-toggle-icon {
    display: inline-block;
    width: 1.5rem;
    height: 1.5rem;
    background-color: var(--color-text);
    -webkit-mask-size: contain;
    mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
    transition:
      background-color 0.3s,
      transform 0.5s ease;

    &.sun {
      -webkit-mask-image: url('../assets/icons/sun.svg');
      mask-image: url('../assets/icons/sun.svg');
    }

    &.moon {
      -webkit-mask-image: url('../assets/icons/moon.svg');
      mask-image: url('../assets/icons/moon.svg');
    }
  }
}
</style>
