<script setup>
import { ref } from 'vue'
import { Field, Form } from 'vee-validate'
import * as yup from 'yup'
import contents from '@/assets/contents.json'

const contact = contents.contact
const formRef = ref(null)
const isSubmitting = ref(false)
const submitStatus = ref('idle')
const submitMessage = ref('')

const schema = yup.object({
  name: yup.string().trim().required('Le nom est requis'),
  email: yup
    .string()
    .trim()
    .email('Veuillez saisir une adresse email valide')
    .required("L'email est requis"),
  message: yup.string().trim().required('Le message est requis'),
})

async function onSubmit(values) {
  if (isSubmitting.value) return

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
  formData.append('name', values.name)
  formData.append('email', values.email)
  formData.append('message', values.message)

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
      headers: {
        Accept: 'application/json',
      },
    })

    if (response.ok) {
      submitStatus.value = 'success'
      submitMessage.value = contact.success
      formRef.value?.resetForm()
    } else {
      submitStatus.value = 'error'
      submitMessage.value = contact.errorGeneric
    }
  } catch {
    submitStatus.value = 'error'
    submitMessage.value = contact.errorGeneric
  } finally {
    isSubmitting.value = false
  }
}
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
        <div class="field-group">
          <label for="contact-name" class="mono-label">{{ contact.fields.name }}</label>
          <Field v-slot="{ field, errorMessage }" name="name">
            <input
              v-bind="field"
              id="contact-name"
              type="text"
              autocomplete="name"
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
              :aria-invalid="Boolean(errorMessage)"
              :aria-describedby="errorMessage ? 'contact-email-error' : undefined"
            />
            <span v-if="errorMessage" id="contact-email-error" class="field-error" role="alert">
              {{ errorMessage }}
            </span>
          </Field>
        </div>

        <div class="field-group">
          <label for="contact-message" class="mono-label">{{ contact.fields.message }}</label>
          <Field v-slot="{ field, errorMessage }" name="message">
            <textarea
              v-bind="field"
              id="contact-message"
              rows="5"
              :aria-invalid="Boolean(errorMessage)"
              :aria-describedby="errorMessage ? 'contact-message-error' : undefined"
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
}

.contact-lead {
  color: var(--color-ink-muted);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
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

input,
textarea {
  width: 100%;
  padding: 0.75rem 0.875rem;
  background-color: var(--color-bg);
  color: var(--color-ink);
  border: 1px solid var(--color-input-border);
  border-radius: 0;
  font-size: 1rem;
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
  font-size: 0.875rem;
  color: var(--color-error);
}

.form-banner {
  padding: 0.875rem 1rem;
  font-size: 0.9375rem;
  border: 1px solid;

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
