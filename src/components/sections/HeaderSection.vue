<template>
  <header class="site-header">
    <button
      class="menu-toggle"
      @click="isMenuOpen = !isMenuOpen"
      :class="{ 'is-active': isMenuOpen }"
      :aria-label="isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
    >
      <span class="hamburger"></span>
    </button>
    <nav :class="{ 'is-open': isMenuOpen }">
      <a
        v-for="section in sections"
        :key="section.id"
        :href="section.href"
        @click.prevent="scrollTo(section.id)"
      >
        {{ section.label }}
      </a>
    </nav>
    <ThemeToggle class="header-theme-toggle" />
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import ThemeToggle from '@/components/ThemeToggle.vue'

const sections = ref([])
const isMenuOpen = ref(false)

function scrollTo(id) {
  isMenuOpen.value = false
  const el = document.getElementById(id) || document.querySelector(`section.${id}`)
  if (el) {
    // offset by 50 pixels to account for the sticky header and some space
    const y = el.getBoundingClientRect().top + window.scrollY - 50
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}

onMounted(() => {
  setTimeout(() => {
    const sectionElements = document.querySelectorAll('section')
    sections.value = Array.from(sectionElements).map((sec) => {
      const hash = sec.id ? `#${sec.id}` : '#'
      const rawName = sec.id || sec.className
      const label = rawName.charAt(0).toUpperCase() + rawName.slice(1)
      return {
        id: rawName,
        href: hash,
        label: label,
      }
    })
  }, 100)
})
</script>

<style>
.site-header {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  line-height: 1.5;
  display: flex;
  justify-content: center;
  background-color: var(--color-background);
  z-index: 100;
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  margin-right: calc(-50vw + 50%);
  padding: 1rem 0;
  border-bottom: 1px solid var(--color-border);

  .menu-toggle {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 1rem;
    z-index: 101;
  }

  .header-theme-toggle {
    position: absolute;
    right: 2rem;
    top: 50%;
    transform: translateY(-50%);
  }

  .hamburger {
    display: block;
    width: 24px;
    height: 2px;
    background: var(--color-text);
    position: relative;
    transition: background 0.3s;
  }

  .hamburger::before,
  .hamburger::after {
    content: '';
    position: absolute;
    width: 24px;
    height: 2px;
    background: var(--color-text);
    left: 0;
    transition: transform 0.3s;
  }

  .hamburger::before {
    top: -8px;
  }
  .hamburger::after {
    bottom: -8px;
  }

  .menu-toggle.is-active .hamburger {
    background: transparent;
  }

  .menu-toggle.is-active .hamburger::before {
    transform: translateY(8px) rotate(45deg);
  }

  .menu-toggle.is-active .hamburger::after {
    transform: translateY(-8px) rotate(-45deg);
  }

  nav {
    display: flex;
    place-items: center;
    flex-direction: row;
    transition: all 0.3s ease;

    a {
      display: inline-block;
      padding: 0 1.3rem;
      color: inherit;
      font-weight: 500;
    }

    a:not(:first-child) {
      border-left: 2px solid var(--color-border);
    }

    a:hover {
      color: var(--color-primary);
      transform: translateY(-2px);
    }
  }

  @media (max-width: 768px) {
    justify-content: flex-end;
    align-items: center;
    padding-right: 1rem;

    .menu-toggle {
      display: block;
    }

    .header-theme-toggle {
      right: 4.5rem;
    }

    nav {
      position: fixed;
      top: 0;
      right: -100%;
      width: 70%;
      height: 100vh;
      background-color: var(--color-background);
      flex-direction: column;
      justify-content: center;
      box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
      z-index: 100;

      &.is-open {
        right: 0;
      }

      a {
        padding: 1.5rem;
        font-size: 1.2rem;
        width: 100%;
        text-align: center;
      }

      a:not(:first-child) {
        border-left: none;
        border-top: 1px solid var(--color-border);
      }
    }
  }
}
</style>
