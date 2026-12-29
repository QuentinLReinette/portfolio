import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollSpy(navItems) {
  const activeId = ref('')
  const lastNavId = navItems.at(-1)?.id || ''

  let observer = null
  let scrollFrameId = null
  let sectionOrder = []
  const intersectingIds = new Set()

  function isNearBottom() {
    return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
  }

  function syncActiveSection() {
    if (window.scrollY < 40) {
      activeId.value = ''
      return
    }
    if (isNearBottom() && lastNavId) {
      activeId.value = lastNavId
      return
    }
    const topId = sectionOrder.find((id) => intersectingIds.has(id))
    if (topId) {
      activeId.value = topId === 'accueil' ? '' : topId
    }
  }

  function handleScroll() {
    if (scrollFrameId !== null) return
    scrollFrameId = window.requestAnimationFrame(() => {
      scrollFrameId = null
      syncActiveSection()
    })
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })

    const heroEl = document.getElementById('accueil')
    const sectionElements = [
      heroEl,
      ...navItems.map((item) => document.getElementById(item.id)),
    ].filter(Boolean)

    if (sectionElements.length > 0 && 'IntersectionObserver' in window) {
      sectionOrder = sectionElements.map((el) => el.id)

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              intersectingIds.add(entry.target.id)
            } else {
              intersectingIds.delete(entry.target.id)
            }
          })
          syncActiveSection()
        },
        { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
      )

      sectionElements.forEach((el) => observer.observe(el))
    }
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
    if (scrollFrameId !== null) {
      window.cancelAnimationFrame(scrollFrameId)
      scrollFrameId = null
    }
    if (observer) {
      observer.disconnect()
      observer = null
    }
    intersectingIds.clear()
  })

  return { activeId }
}
