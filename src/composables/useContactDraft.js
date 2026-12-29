import { onMounted, onUnmounted } from 'vue'

export function useContactDraft(form, { storageKey, debounceMs = 350 }) {
  let draftTimer = null

  function writeDraft() {
    try {
      sessionStorage.setItem(
        storageKey,
        JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      )
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  function saveDraft() {
    if (draftTimer !== null) {
      clearTimeout(draftTimer)
    }
    draftTimer = setTimeout(() => {
      draftTimer = null
      writeDraft()
    }, debounceMs)
  }

  function flushDraft() {
    if (draftTimer !== null) {
      clearTimeout(draftTimer)
      draftTimer = null
      writeDraft()
    }
  }

  function clearDraft() {
    if (draftTimer !== null) {
      clearTimeout(draftTimer)
      draftTimer = null
    }
    try {
      sessionStorage.removeItem(storageKey)
    } catch {
      // Ignore storage errors
    }
  }

  onMounted(() => {
    window.addEventListener('pagehide', flushDraft)

    try {
      const raw = sessionStorage.getItem(storageKey)
      if (!raw) return
      const draft = JSON.parse(raw)
      if (draft && typeof draft === 'object') {
        form.name = typeof draft.name === 'string' ? draft.name : ''
        form.email = typeof draft.email === 'string' ? draft.email : ''
        form.message = typeof draft.message === 'string' ? draft.message : ''
      }
    } catch {
      // Ignore malformed draft or storage restrictions
    }
  })

  onUnmounted(() => {
    window.removeEventListener('pagehide', flushDraft)
    if (draftTimer !== null) {
      clearTimeout(draftTimer)
      draftTimer = null
    }
  })

  return {
    saveDraft,
    flushDraft,
    clearDraft,
  }
}
