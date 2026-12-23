<script setup>
import { ref, onUnmounted } from 'vue'
import { Field, Form } from 'vee-validate'
import * as yup from 'yup'
import contents from '@/assets/contents.json'

const MAX_NAME_LENGTH = 100
const MAX_EMAIL_LENGTH = 254
const MIN_MESSAGE_LENGTH = 10
const MAX_MESSAGE_LENGTH = 2000
const REQUEST_TIMEOUT_MS = 15000

const contact = contents.contact
const formRef = ref(null)
const isSubmitting = ref(false)
const submitStatus = ref('idle')
const submitMessage = ref('')
const messageLength = ref(0)
const honeypot = ref('')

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

  if (honeypot.value.trim() !== '') {
    submitStatus.value = 'success'
    submitMessage.value = contact.success
    formRef.value?.resetForm()
    messageLength.value = 0
    return
  }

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
      </div>

      <Form
        ref="formRef"
        class="contact-form"
        :validation-schema="schema"
        novalidate
        @submit="onSubmit"
      >
        <p class="form-note mono-label">{{ contact.requiredNote }}</p>

        <input
          id=""
          v-model="honeypot"
          type="text"
          name="_gotcha"
          class="sr-only"
          tabindex="-1"
          autocomplete="off"
          aria-hidden="true"
        />

        <div class="field-group">
          <label for="contact-name" class="mono-label">{{ contact.fields.name }}</label>
          <Field v-slot="{ field, errorMessage }" name="name">
            <input
              v-bind="field"
              id="contact-name"
              type="text"
              autocomplete="name"
              aria-required="true"
              :maxlength="MAX_NAME_LENGTH"
              :aria-invalid="Boolean(errorMessage)"
              :aria-describedby="errorMessage ? 'contact-name-error' : undefined"
            />
            <span v-if="errorMessage" id="contact-name-error" class="field-error" role="alert">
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
              :maxlength="MAX_EMAIL_LENGTH"
              :aria-invalid="Boolean(errorMessage)"
              :aria-describedby="errorMessage ? 'contact-email-error' : undefined"
            />
            <span v-if="errorMessage" id="contact-email-error" class="field-error" role="alert">
              {{ errorMessage }}
            </span>
          </Field>
        </div>

        <div class="field-group">
          <div class="label-row">
            <label for="contact-message" class="mono-label">{{ contact.fields.message }}</label>
            <span id="contact-message-count" class="mono-label char-count" aria-live="off">
              {{ messageLength }} / {{ MAX_MESSAGE_LENGTH }}
            </span>
          </div>
          <Field v-slot="{ field, errorMessage }" name="message">
            <textarea
              v-bind="field"
              id="contact-message"
              rows="5"
              aria-required="true"
              :maxlength="MAX_MESSAGE_LENGTH"
              :aria-invalid="Boolean(errorMessage)"
              :aria-describedby="
                errorMessage
                  ? 'contact-message-count contact-message-error'
                  : 'contact-message-count'
              "
              @input="messageLength = $event.target.value.length"
            ></textarea>
            <span v-if="errorMessage" id="contact-message-error" class="field-error" role="alert">
              {{ errorMessage }}
            </span>
          </Field>
        </div>

        <div
          v-if="submitStatus === 'success'"
          class="form-banner is-success"
          role="status"
          aria-live="polite"
        >
          {{ submitMessage }}
        </div>

        <div v-if="submitStatus === 'error'" class="form-banner is-error" role="alert">
          {{ submitMessage }}
        </div>

        <div class="form-actions">
          <button type="submit" class="btn-primary" :disabled="isSubmitting">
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

.contact-form {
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
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
}

.char-count {
  color: var(--color-ink-muted);
}

.form-note {
  color: var(--color-ink-muted);
}

input,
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
