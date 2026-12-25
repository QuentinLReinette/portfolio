<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import { Field, Form } from 'vee-validate'
import * as yup from 'yup'
import contents from '@/assets/contents.json'
import { isSafeUrl } from '@/utils/url'

const MAX_NAME_LENGTH = 100
const MAX_EMAIL_LENGTH = 254
const MIN_MESSAGE_LENGTH = 10
const MAX_MESSAGE_LENGTH = 2000
const REQUEST_TIMEOUT_MS = 15000
const DRAFT_STORAGE_KEY = 'portfolio_contact_draft'

const contact = contents.contact
const profile = contents.profile
const formRef = ref(null)
const isSubmitting = ref(false)
const submitStatus = ref('idle')
const submitMessage = ref('')
const validationSummary = ref('')
const messageLength = ref(0)
const trimmedMessageLength = ref(0)
const honeypot = ref('')

const directEmail = computed(() => {
  const email = (profile.email || '').trim()
  return email.includes('@') ? email : ''
})

const linkedinUrl = computed(() =>
  isSafeUrl(profile.links?.linkedin) ? profile.links.linkedin.trim() : '',
)

let activeController = null
let activeTimeout = null

const schema = yup.object({
  name: yup
    .string()
    .trim()
    .max(MAX_NAME_LENGTH, `Le nom ne peut pas dépasser ${MAX_NAME_LENGTH} caractères`)
    .required('Le nom est requis'),
  email: yup
    .string()
    .trim()
    .max(MAX_EMAIL_LENGTH, `L'email ne peut pas dépasser ${MAX_EMAIL_LENGTH} caractères`)
    .email('Veuillez saisir une adresse email valide')
    .required("L'email est requis"),
  message: yup
    .string()
    .trim()
    .min(MIN_MESSAGE_LENGTH, `Le message doit contenir au moins ${MIN_MESSAGE_LENGTH} caractères`)
    .max(MAX_MESSAGE_LENGTH, `Le message ne peut pas dépasser ${MAX_MESSAGE_LENGTH} caractères`)
    .required('Le message est requis'),
})

function saveDraft() {
  if (submitStatus.value !== 'idle') {
    submitStatus.value = 'idle'
    submitMessage.value = ''
  }
  void nextTick(() => {
    if (!formRef.value) return
    try {
      const values = formRef.value.getValues()
      sessionStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          name: values.name || '',
          email: values.email || '',
          message: values.message || '',
        }),
      )
    } catch {
      // Ignore storage errors in restricted contexts
    }
  })
}

function clearDraft() {
  try {
    sessionStorage.removeItem(DRAFT_STORAGE_KEY)
  } catch {
    // Ignore storage errors
  }
}

function handleMessageInput(event) {
  messageLength.value = event.target.value.length
  trimmedMessageLength.value = event.target.value.trim().length
  saveDraft()
}

async function onInvalidSubmit({ errors }) {
  const firstKey = Object.keys(errors)[0]
  const count = Object.keys(errors).length
  validationSummary.value = ''
  await nextTick()
  validationSummary.value =
    count === 1
      ? '1 champ comporte une erreur. Vérifiez le champ indiqué.'
      : `${count} champs comportent des erreurs. Vérifiez les champs indiqués.`

  if (firstKey) {
    const el = document.getElementById(`contact-${firstKey}`)
    el?.focus()
  }
}

function clearPendingRequest() {
  if (activeTimeout) {
    clearTimeout(activeTimeout)
    activeTimeout = null
  }
  if (activeController) {
    activeController.abort()
    activeController = null
  }
}

async function onSubmit(values) {
  if (isSubmitting.value) return
  validationSummary.value = ''

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    submitStatus.value = 'error'
    submitMessage.value = contact.errorOffline
    return
  }

  const endpoint = import.meta.env.VITE_FORMSPREE_URL
  if (!endpoint || endpoint.includes('[')) {
    submitStatus.value = 'error'
    submitMessage.value = contact.errorConfig
    return
  }

  isSubmitting.value = true
  submitStatus.value = 'idle'
  submitMessage.value = ''

  const formData = new FormData()
  formData.append('name', values.name.trim())
  formData.append('email', values.email.trim())
  formData.append('message', values.message.trim())
  if (honeypot.value) {
    formData.append('_gotcha', honeypot.value)
  }

  activeController = new AbortController()
  activeTimeout = setTimeout(() => {
    activeController?.abort()
  }, REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
      headers: {
        Accept: 'application/json',
      },
      signal: activeController.signal,
    })

    if (response.ok) {
      submitStatus.value = 'success'
      submitMessage.value = contact.success
      formRef.value?.resetForm()
      messageLength.value = 0
      trimmedMessageLength.value = 0
      honeypot.value = ''
      clearDraft()
    } else if (response.status === 429) {
      submitStatus.value = 'error'
      submitMessage.value = contact.errorRateLimit
    } else if (response.status === 400 || response.status === 422) {
      submitStatus.value = 'error'
      submitMessage.value = contact.errorValidation
    } else {
      submitStatus.value = 'error'
      submitMessage.value = contact.errorGeneric
    }
  } catch (error) {
    submitStatus.value = 'error'
    if (error?.name === 'AbortError') {
      submitMessage.value = contact.errorTimeout
    } else if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      submitMessage.value = contact.errorOffline
    } else {
      submitMessage.value = contact.errorGeneric
    }
  } finally {
    if (activeTimeout) {
      clearTimeout(activeTimeout)
      activeTimeout = null
    }
    activeController = null
    isSubmitting.value = false
  }
}

onMounted(() => {
  try {
    const raw = sessionStorage.getItem(DRAFT_STORAGE_KEY)
    if (!raw) return
    const draft = JSON.parse(raw)
    if (draft && typeof draft === 'object') {
      formRef.value?.setValues(
        {
          name: typeof draft.name === 'string' ? draft.name : '',
          email: typeof draft.email === 'string' ? draft.email : '',
          message: typeof draft.message === 'string' ? draft.message : '',
        },
        false,
      )
      if (typeof draft.message === 'string') {
        messageLength.value = draft.message.length
        trimmedMessageLength.value = draft.message.trim().length
      }
    }
  } catch {
    // Ignore malformed draft or storage restrictions
  }
})

onUnmounted(() => {
  clearPendingRequest()
})
</script>

<template>
  <section id="contact" class="contact-section">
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

      <Form
        ref="formRef"
        class="contact-form"
        :validation-schema="schema"
        :aria-busy="isSubmitting"
        novalidate
        @submit="onSubmit"
        @invalid-submit="onInvalidSubmit"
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
          <Field v-slot="{ field, errorMessage }" name="name">
            <input
              v-bind="field"
              id="contact-name"
              type="text"
              autocomplete="name"
              aria-required="true"
              :disabled="isSubmitting"
              :maxlength="MAX_NAME_LENGTH"
              :aria-invalid="Boolean(errorMessage)"
              :aria-describedby="errorMessage ? 'contact-name-error' : undefined"
              @input="saveDraft"
            />
            <span v-if="errorMessage" id="contact-name-error" class="field-error">
              {{ errorMessage }}
            </span>
          </Field>
        </div>

        <div class="field-group">
          <label for="contact-email" class="mono-label">{{ contact.fields.email }}</label>
          <Field v-slot="{ field, errorMessage }" name="email">
            <input
              v-bind="field"
              id="contact-email"
              type="email"
              autocomplete="email"
              aria-required="true"
              :disabled="isSubmitting"
              :maxlength="MAX_EMAIL_LENGTH"
              :aria-invalid="Boolean(errorMessage)"
              :aria-describedby="errorMessage ? 'contact-email-error' : undefined"
              @input="saveDraft"
            />
            <span v-if="errorMessage" id="contact-email-error" class="field-error">
              {{ errorMessage }}
            </span>
          </Field>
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
          <Field v-slot="{ field, errorMessage }" name="message">
            <textarea
              v-bind="field"
              id="contact-message"
              rows="5"
              aria-required="true"
              :disabled="isSubmitting"
              :maxlength="MAX_MESSAGE_LENGTH"
              :aria-invalid="Boolean(errorMessage)"
              :aria-describedby="
                errorMessage
                  ? 'contact-message-count contact-message-error'
                  : 'contact-message-count'
              "
              @input="handleMessageInput"
            ></textarea>
            <span v-if="errorMessage" id="contact-message-error" class="field-error">
              {{ errorMessage }}
            </span>
          </Field>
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
      </Form>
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
