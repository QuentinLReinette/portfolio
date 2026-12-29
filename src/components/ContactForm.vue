<script setup>
import { ref, reactive, computed, nextTick, onUnmounted } from 'vue'
import ExternalLink from '@/components/ExternalLink.vue'
import { useContactDraft } from '@/composables/useContactDraft'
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

const props = defineProps({
  contact: {
    type: Object,
    required: true,
  },
  directEmail: {
    type: String,
    default: '',
  },
  linkedinUrl: {
    type: String,
    default: '',
  },
})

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

const messageLength = computed(() => form.message.length)
const trimmedMessageLength = computed(() => form.message.trim().length)

const { saveDraft, flushDraft, clearDraft } = useContactDraft(form, {
  storageKey: DRAFT_STORAGE_KEY,
})

let activeController = null

function handleFieldInput(field) {
  if (submitStatus.value !== 'idle') {
    submitStatus.value = 'idle'
    submitMessage.value = ''
  }
  if (touched[field] || hasAttemptedSubmit.value) {
    errors[field] = validateField(field, form[field])
  }
  saveDraft()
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
      submitMessage.value = props.contact.success
      resetFormState()
      clearDraft()
    } else {
      submitStatus.value = 'error'
      submitMessage.value = props.contact[result.errorKey] || props.contact.errorGeneric
    }
  } finally {
    if (activeController === controller) {
      activeController = null
    }
    isSubmitting.value = false
  }
}

onUnmounted(() => {
  if (activeController) {
    activeController.abort()
    activeController = null
  }
})
</script>

<template>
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
        :readonly="isSubmitting"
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
        :readonly="isSubmitting"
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
        :readonly="isSubmitting"
        :maxlength="MAX_MESSAGE_LENGTH"
        :aria-invalid="Boolean(errors.message)"
        :aria-describedby="
          errors.message ? 'contact-message-count contact-message-error' : 'contact-message-count'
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
          <ExternalLink :href="linkedinUrl">LinkedIn</ExternalLink>
        </p>
      </div>
    </div>

    <div class="form-actions">
      <button type="submit" class="btn-primary" :aria-disabled="isSubmitting">
        {{ isSubmitting ? contact.submitting : contact.submit }}
      </button>
    </div>
  </form>
</template>

<style scoped>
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

.field-group input,
.field-group textarea {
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
</style>
