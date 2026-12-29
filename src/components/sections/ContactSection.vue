<script setup>
import { ref, reactive, computed, nextTick, onMounted, onUnmounted } from 'vue'
import contents from '@/assets/contents.json'
import { isSafeUrl } from '@/utils/url'
import {
  MAX_NAME_LENGTH,
  MAX_EMAIL_LENGTH,
  MIN_MESSAGE_LENGTH,
  MAX_MESSAGE_LENGTH,
  CONTACT_FIELDS,
  validateField,
  validateContactForm,
} from '@/utils/contactValidation'
import { submitContactForm } from '@/utils/contactApi'

const DRAFT_STORAGE_KEY = 'portfolio_contact_draft'
const DRAFT_DEBOUNCE_MS = 350

const contact = contents.contact
const profile = contents.profile

const form = reactive({
  name: '',
  email: '',
  message: '',
})
const errors = reactive({
  name: '',
  email: '',
  message: '',
})
const touched = reactive({
  name: false,
  email: false,
  message: false,
})

const hasAttemptedSubmit = ref(false)
const isSubmitting = ref(false)
const submitStatus = ref('idle')
const submitMessage = ref('')
const validationSummary = ref('')
const honeypot = ref('')

const rawEmail = (profile.email || '').trim()
const directEmail = rawEmail.includes('@') ? rawEmail : ''
const linkedinUrl = isSafeUrl(profile.links?.linkedin) ? profile.links.linkedin.trim() : ''

const messageLength = computed(() => form.message.length)
const trimmedMessageLength = computed(() => form.message.trim().length)

let activeController = null
let draftTimer = null

function writeDraft() {
  try {
    sessionStorage.setItem(
      DRAFT_STORAGE_KEY,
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

function scheduleSaveDraft() {
  if (draftTimer !== null) {
    clearTimeout(draftTimer)
  }
  draftTimer = setTimeout(() => {
    draftTimer = null
    writeDraft()
  }, DRAFT_DEBOUNCE_MS)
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
    sessionStorage.removeItem(DRAFT_STORAGE_KEY)
  } catch {
    // Ignore storage errors
  }
}

function handleFieldInput(field) {
  if (submitStatus.value !== 'idle') {
    submitStatus.value = 'idle'
    submitMessage.value = ''
  }
  if (touched[field] || hasAttemptedSubmit.value) {
    errors[field] = validateField(field, form[field])
  }
  scheduleSaveDraft()
}

function handleFieldBlur(field) {
  touched[field] = true
  errors[field] = validateField(field, form[field])
  flushDraft()
}

function resetFormState() {
  for (const field of CONTACT_FIELDS) {
    form[field] = ''
    errors[field] = ''
    touched[field] = false
  }
  hasAttemptedSubmit.value = false
  honeypot.value = ''
}

async function handleSubmit() {
  if (isSubmitting.value) return
  hasAttemptedSubmit.value = true

  const { valid, errors: nextErrors } = validateContactForm(form)
  for (const field of CONTACT_FIELDS) {
    errors[field] = nextErrors[field] || ''
  }

  if (!valid) {
    const firstKey = CONTACT_FIELDS.find((field) => nextErrors[field])
    const count = Object.keys(nextErrors).length
    validationSummary.value = ''
    await nextTick()
    validationSummary.value =
      count === 1
        ? '1 champ comporte une erreur. Vérifiez le champ indiqué.'
        : `${count} champs comportent des erreurs. Vérifiez les champs indiqués.`

    if (firstKey) {
      document.getElementById(`contact-${firstKey}`)?.focus()
    }
    return
  }

  validationSummary.value = ''
  isSubmitting.value = true
  submitStatus.value = 'idle'
  submitMessage.value = ''

  const controller = new AbortController()
  activeController = controller

  try {
    const result = await submitContactForm(
      {
        endpoint: import.meta.env.VITE_FORMSPREE_URL,
        values: form,
        honeypot: honeypot.value,
      },
      { controller },
    )

    if (result.aborted) return

    if (result.ok) {
      submitStatus.value = 'success'
      submitMessage.value = contact.success
      resetFormState()
      clearDraft()
    } else {
      submitStatus.value = 'error'
      submitMessage.value = contact[result.errorKey] || contact.errorGeneric
    }
  } finally {
    if (activeController === controller) {
      activeController = null
    }
    isSubmitting.value = false
  }
}

onMounted(() => {
  window.addEventListener('pagehide', flushDraft)

  try {
    const raw = sessionStorage.getItem(DRAFT_STORAGE_KEY)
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
  if (activeController) {
    activeController.abort()
    activeController = null
  }
})
</script>

<template>
  <section id="contact" tabindex="-1" class="contact-section">
    <div class="plate-container contact-grid">
      <div class="contact-intro">
        <h2>{{ contact.title }}</h2>
        <p class="contact-lead">{{ contact.lead }}</p>
        <p v-if="directEmail" class="direct-contact">
          <span class="mono-label">Email direct</span>
          <a :href="`mailto:${directEmail}`" class="direct-email-link">{{ directEmail }}</a>
        </p>
        <p v-if="linkedinUrl" class="direct-contact">
          <span class="mono-label">Autre canal</span>
          <a
            :href="linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="direct-email-link"
          >
            LinkedIn <span aria-hidden="true">↗</span>
            <span class="sr-only"> (nouvel onglet)</span>
          </a>
        </p>
      </div>

      <form
        class="contact-form no-print"
        :aria-busy="isSubmitting"
        novalidate
        @submit.prevent="handleSubmit"
      >
        <p class="form-note mono-label">{{ contact.requiredNote }}</p>

        <div class="sr-only" aria-hidden="true">
          <label for="contact-gotcha">Ne pas remplir ce champ</label>
          <input
            id="contact-gotcha"
            v-model="honeypot"
            type="text"
            name="_gotcha"
            tabindex="-1"
            autocomplete="off"
            data-lpignore="true"
            data-1p-ignore="true"
            aria-hidden="true"
          />
        </div>

        <div class="field-group">
          <label for="contact-name" class="mono-label">{{ contact.fields.name }}</label>
          <input
            id="contact-name"
            v-model="form.name"
            name="name"
            type="text"
            autocomplete="name"
            aria-required="true"
            :disabled="isSubmitting"
            :maxlength="MAX_NAME_LENGTH"
            :aria-invalid="Boolean(errors.name)"
            :aria-describedby="errors.name ? 'contact-name-error' : undefined"
            @input="handleFieldInput('name')"
            @blur="handleFieldBlur('name')"
          />
          <span v-if="errors.name" id="contact-name-error" class="field-error">
            {{ errors.name }}
          </span>
        </div>

        <div class="field-group">
          <label for="contact-email" class="mono-label">{{ contact.fields.email }}</label>
          <input
            id="contact-email"
            v-model="form.email"
            name="email"
            type="email"
            autocomplete="email"
            aria-required="true"
            :disabled="isSubmitting"
            :maxlength="MAX_EMAIL_LENGTH"
            :aria-invalid="Boolean(errors.email)"
            :aria-describedby="errors.email ? 'contact-email-error' : undefined"
            @input="handleFieldInput('email')"
            @blur="handleFieldBlur('email')"
          />
          <span v-if="errors.email" id="contact-email-error" class="field-error">
            {{ errors.email }}
          </span>
        </div>

        <div class="field-group">
          <div class="label-row">
            <label for="contact-message" class="mono-label">{{ contact.fields.message }}</label>
            <span
              id="contact-message-count"
              class="mono-label char-count"
              :class="{
                'is-ready':
                  trimmedMessageLength >= MIN_MESSAGE_LENGTH && messageLength < MAX_MESSAGE_LENGTH,
                'is-limit': messageLength >= MAX_MESSAGE_LENGTH,
              }"
              aria-live="off"
            >
              {{ messageLength }} / {{ MAX_MESSAGE_LENGTH }} · min. {{ MIN_MESSAGE_LENGTH }}
            </span>
          </div>
          <textarea
            id="contact-message"
            v-model="form.message"
            name="message"
            rows="5"
            aria-required="true"
            :disabled="isSubmitting"
            :maxlength="MAX_MESSAGE_LENGTH"
            :aria-invalid="Boolean(errors.message)"
            :aria-describedby="
              errors.message
                ? 'contact-message-count contact-message-error'
                : 'contact-message-count'
            "
            @input="handleFieldInput('message')"
            @blur="handleFieldBlur('message')"
          ></textarea>
          <span v-if="errors.message" id="contact-message-error" class="field-error">
            {{ errors.message }}
          </span>
        </div>

        <p class="sr-only" role="status" aria-live="polite">
          {{ validationSummary }}
        </p>

        <div role="status" aria-live="polite" :class="{ 'sr-only': submitStatus !== 'success' }">
          <div v-if="submitStatus === 'success'" class="form-banner is-success">
            {{ submitMessage }}
          </div>
        </div>

        <div role="alert" :class="{ 'sr-only': submitStatus !== 'error' }">
          <div v-if="submitStatus === 'error'" class="form-banner is-error">
            <p>{{ submitMessage }}</p>
            <p v-if="directEmail" class="banner-fallback">
              Ou écrivez directement à
              <a :href="`mailto:${directEmail}`">{{ directEmail }}</a>
            </p>
            <p v-if="linkedinUrl" class="banner-fallback">
              Ou contactez-moi directement sur
              <a :href="linkedinUrl" target="_blank" rel="noopener noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
                <span class="sr-only"> (nouvel onglet)</span>
              </a>
            </p>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn-primary" :aria-disabled="isSubmitting">
            {{ isSubmitting ? contact.submitting : contact.submit }}
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  padding-top: var(--space-2xl);
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: start;
}

.contact-intro {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0;
}

.contact-lead {
  color: var(--color-ink-muted);
}

.direct-contact {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding-top: 1rem;
  border-top: 1px solid var(--color-hairline);

  span {
    color: var(--color-ink-muted);
  }
}

.direct-email-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-weight: 500;
  color: var(--color-ink);
  text-decoration: underline;
}

.contact-form {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  min-width: 0;
  padding: clamp(1.25rem, 3vw, 2rem);
  background-color: var(--color-surface);
  border: 1px solid var(--color-hairline);
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;

  label {
    color: var(--color-ink);
  }
}

.label-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.25rem 0.75rem;
}

.char-count {
  color: var(--color-ink-muted);

  &.is-ready {
    color: var(--color-ink);
  }

  &.is-limit {
    color: var(--color-error);
  }
}

.form-note {
  color: var(--color-ink-muted);
}

input:not(.sr-only),
textarea {
  width: 100%;
  padding: 0.75rem 0.875rem;
  background-color: var(--color-bg);
  color: var(--color-ink);
  border: 1px solid var(--color-input-border);
  border-radius: 0;
  font-size: var(--text-body);
  transition: border-color var(--duration-fast) ease;

  &:focus {
    border-color: var(--color-ink);
  }

  &[aria-invalid='true'] {
    border-color: var(--color-error);
  }
}

textarea {
  resize: vertical;
  min-height: 130px;
}

.field-error {
  font-size: var(--text-xs);
  color: var(--color-error);
  overflow-wrap: break-word;
}

.form-banner {
  padding: 0.875rem 1rem;
  font-size: var(--text-sm);
  border: 1px solid;
  overflow-wrap: break-word;

  &.is-success {
    color: var(--color-success);
    background-color: var(--color-success-bg);
    border-color: var(--color-success);
  }

  &.is-error {
    color: var(--color-error);
    background-color: var(--color-error-bg);
    border-color: var(--color-error);
  }
}

.banner-fallback {
  margin-top: 0.5rem;
}

.form-actions {
  display: flex;
  justify-content: flex-start;
  padding-top: 0.25rem;
}

@media (min-width: 900px) {
  .contact-grid {
    grid-template-columns: 0.9fr 1.1fr;
    gap: 4rem;
  }
}
</style>
