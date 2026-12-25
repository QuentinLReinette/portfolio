<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import contents from '@/assets/contents.json'
import ThemeToggle from '@/components/ThemeToggle.vue'

const navItems = contents.navigation
const profile = contents.profile

const activeId = ref('')
const isMenuOpen = ref(false)
const menuButtonRef = ref(null)
const drawerRef = ref(null)

let observer = null

function setBackgroundInert(inert) {
  const mainEl = document.querySelector('main')
  const footerEl = document.querySelector('footer')
  if (mainEl) mainEl.inert = inert
  if (footerEl) footerEl.inert = inert
}

function closeMenu(restoreFocus = false) {
  if (!isMenuOpen.value) return
  isMenuOpen.value = false
  if (restoreFocus && menuButtonRef.value) {
    menuButtonRef.value.focus()
  }
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function handleNavClick() {
  closeMenu(false)
}

function handleKeydown(event) {
  if (event.key === 'Escape' && isMenuOpen.value) {
    event.stopImmediatePropagation()
    closeMenu(true)
  }
}

function handleResize() {
  if (window.innerWidth >= 900 && isMenuOpen.value) {
    closeMenu(false)
  }
}

function handleScroll() {
  if (window.scrollY < 40) {
    activeId.value = ''
    return
  }
  const nearBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
  if (nearBottom) {
    activeId.value = 'contact'
  }
}

watch(isMenuOpen, async (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  setBackgroundInert(open)
  if (open) {
    await nextTick()
    const firstLink = drawerRef.value?.querySelector('a')
    firstLink?.focus()
  }
})

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('resize', handleResize)
  window.addEventListener('scroll', handleScroll, { passive: true })

  const heroEl = document.getElementById('accueil')
  const sectionElements = [
    heroEl,
    ...navItems.map((item) => document.getElementById(item.id)),
  ].filter(Boolean)

  if (sectionElements.length > 0 && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          const topId = visible[0].target.id
          activeId.value = topId === 'accueil' ? '' : topId
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
    )

    sectionElements.forEach((el) => observer.observe(el))
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('scroll', handleScroll)
  document.body.style.overflow = ''
  setBackgroundInert(false)
  if (observer) {
    observer.disconnect()
    observer = null
  }
})
</script>

<template>
  <header class="site-header">
    <div class="plate-container header-inner">
      <a href="#accueil" class="brand mono-label">{{ profile.name }}</a>

      <nav class="desktop-nav" aria-label="Navigation principale">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          class="nav-link mono-label"
          :class="{ 'is-active': activeId === item.id }"
          :aria-current="activeId === item.id ? 'location' : undefined"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="header-actions">
        <span class="availability-seal mono-label">{{ profile.availability }}</span>
        <ThemeToggle />
        <button
          ref="menuButtonRef"
          type="button"
          class="menu-toggle"
          :aria-expanded="isMenuOpen"
          aria-controls="mobile-nav"
          :aria-label="isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="toggleMenu"
        >
          <span class="menu-bars" :class="{ 'is-open': isMenuOpen }" aria-hidden="true"></span>
        </button>
      </div>
    </div>

    <div
      v-if="isMenuOpen"
      class="drawer-backdrop"
      aria-hidden="true"
      @click="closeMenu(true)"
    ></div>

    <nav
      id="mobile-nav"
      ref="drawerRef"
      class="mobile-drawer"
      :class="{ 'is-open': isMenuOpen }"
      :inert="!isMenuOpen"
      aria-label="Navigation mobile"
    >
      <div class="drawer-seal mono-label">{{ profile.availability }}</div>
      <a
        v-for="item in navItems"
        :key="item.id"
        :href="`#${item.id}`"
        class="drawer-link mono-label"
        :class="{ 'is-active': activeId === item.id }"
        :aria-current="activeId === item.id ? 'location' : undefined"
        @click="handleNavClick"
      >
        {{ item.label }}
      </a>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-hairline);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: var(--header-height);
}

.brand {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--color-ink);
  text-decoration: none;
  white-space: nowrap;

  &:hover {
    text-decoration: underline;
  }
}

.desktop-nav {
  display: none;
  align-items: center;
  gap: 1.25rem;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0;
  color: var(--color-ink-muted);
  text-decoration: none;
  transition: color var(--duration-fast) ease;

  &:hover,
  &.is-active {
    color: var(--color-ink);
  }

  &.is-active::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 6px;
    height: 1.5px;
    background-color: var(--color-ink);
  }
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.availability-seal {
  display: none;
  padding: 0.5rem 0.85rem;
  background-color: var(--color-seal-bg);
  color: var(--color-seal-ink);
  white-space: nowrap;
}

.menu-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  background: transparent;
  border: 1px solid var(--color-hairline);
  border-radius: 0;
  cursor: pointer;

  &:hover {
    border-color: var(--color-ink);
  }
}

.menu-bars {
  position: relative;
  display: block;
  width: 18px;
  height: 1.5px;
  background-color: var(--color-ink);
  transition: background-color var(--duration-fast) ease;

  &::before,
  &::after {
    content: '';
    position: absolute;
    left: 0;
    width: 18px;
    height: 1.5px;
    background-color: var(--color-ink);
    transition: transform var(--duration-fast) ease;
  }

  &::before {
    top: -6px;
  }

  &::after {
    top: 6px;
  }

  &.is-open {
    background-color: transparent;

    &::before {
      transform: translateY(6px) rotate(45deg);
    }

    &::after {
      transform: translateY(-6px) rotate(-45deg);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .menu-bars,
  .menu-bars::before,
  .menu-bars::after {
    transition: none;
  }
}

.drawer-backdrop {
  position: fixed;
  inset: var(--header-height) 0 0 0;
  background-color: var(--color-backdrop);
  z-index: 40;
}

.mobile-drawer {
  position: fixed;
  top: var(--header-height);
  right: 0;
  bottom: 0;
  width: min(320px, 85vw);
  background-color: var(--color-bg);
  border-left: 1px solid var(--color-hairline);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  z-index: 45;
  transform: translateX(100%);
  visibility: hidden;
  transition:
    transform var(--duration-base) var(--ease-plate),
    visibility var(--duration-base) var(--ease-plate);

  &.is-open {
    transform: translateX(0);
    visibility: visible;
  }
}

.drawer-seal {
  padding: 0.65rem 0.85rem;
  margin-bottom: 1rem;
  background-color: var(--color-seal-bg);
  color: var(--color-seal-ink);
}

.drawer-link {
  display: flex;
  align-items: center;
  min-height: 48px;
  padding: 0.75rem 0.25rem;
  color: var(--color-ink);
  text-decoration: none;
  border-bottom: 1px solid var(--color-hairline);

  &.is-active {
    border-left: 2px solid var(--color-ink);
    padding-left: 0.75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mobile-drawer,
  .menu-bars,
  .menu-bars::before,
  .menu-bars::after {
    transition: none;
  }
}

@media (min-width: 900px) {
  .desktop-nav {
    display: flex;
  }

  .menu-toggle,
  .drawer-backdrop,
  .mobile-drawer {
    display: none;
  }
}

@media (min-width: 1120px) {
  .desktop-nav {
    gap: 2rem;
  }

  .availability-seal {
    display: inline-block;
  }
}
</style>
