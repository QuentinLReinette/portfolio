<script setup>
import { ref } from 'vue'

const theme = ref(
  typeof document !== 'undefined' &&
    document.documentElement.getAttribute('data-theme') === 'dark'
    ? 'dark'
    : 'light',
)

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', theme.value)
  try {
    localStorage.setItem('theme', theme.value)
  } catch {
    // Ignore storage errors in private browsing or restricted contexts
  }
}
</script>

<template>
  <button
    type="button"
    class="theme-toggle no-print"
    aria-label="Mode sombre"
    :aria-pressed="theme === 'dark'"
    :title="theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'"
    @click="toggleTheme"
  >
    <span
      class="theme-toggle-icon"
      :class="theme === 'dark' ? 'sun' : 'moon'"
      aria-hidden="true"
    ></span>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  background: transparent;
  border: 1px solid var(--color-input-border);
  border-radius: 0;
  cursor: pointer;
  transition:
    background-color var(--duration-fast) ease,
    border-color var(--duration-fast) ease;

  &:hover {
    background-color: var(--color-ink);
    border-color: var(--color-ink);

    .theme-toggle-icon {
      background-color: var(--color-bg);
    }
  }
}

.theme-toggle-icon {
  display: inline-block;
  width: 1.15rem;
  height: 1.15rem;
  background-color: var(--color-ink);
  -webkit-mask-size: contain;
  mask-size: contain;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  transition: background-color var(--duration-fast) ease;

  &.sun {
    -webkit-mask-image: url('../assets/icons/sun.svg');
    mask-image: url('../assets/icons/sun.svg');
  }

  &.moon {
    -webkit-mask-image: url('../assets/icons/moon.svg');
    mask-image: url('../assets/icons/moon.svg');
  }
}

@media (forced-colors: active) {
  .theme-toggle {
    border: 1px solid ButtonText;
  }

  .theme-toggle-icon,
  .theme-toggle:hover .theme-toggle-icon {
    forced-color-adjust: none;
    background-color: ButtonText;
  }
}
</style>
