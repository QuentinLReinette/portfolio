export const MAX_NAME_LENGTH = 100
export const MAX_EMAIL_LENGTH = 254
export const MIN_MESSAGE_LENGTH = 10
export const MAX_MESSAGE_LENGTH = 2000
export const CONTACT_FIELDS = Object.freeze(['name', 'email', 'message'])

// Linear-time pattern (no nested quantifiers / ReDoS risk)
const EMAIL_PATTERN = /^[^\s@]+@(?:[^\s@.]+\.)+[^\s@.]{2,}$/

export function validateField(field, rawValue) {
  const value = typeof rawValue === 'string' ? rawValue.trim() : ''

  if (field === 'name') {
    if (!value) return 'Le nom est requis'
    if (value.length > MAX_NAME_LENGTH) {
      return `Le nom ne peut pas dépasser ${MAX_NAME_LENGTH} caractères`
    }
    return ''
  }

  if (field === 'email') {
    if (!value) return "L'email est requis"
    if (value.length > MAX_EMAIL_LENGTH) {
      return `L'email ne peut pas dépasser ${MAX_EMAIL_LENGTH} caractères`
    }
    if (!EMAIL_PATTERN.test(value)) return 'Veuillez saisir une adresse email valide'
    return ''
  }

  if (field === 'message') {
    if (!value) return 'Le message est requis'
    if (value.length < MIN_MESSAGE_LENGTH) {
      return `Le message doit contenir au moins ${MIN_MESSAGE_LENGTH} caractères`
    }
    if (value.length > MAX_MESSAGE_LENGTH) {
      return `Le message ne peut pas dépasser ${MAX_MESSAGE_LENGTH} caractères`
    }
    return ''
  }

  return ''
}

export function validateContactForm(values) {
  const errors = {}

  for (const field of CONTACT_FIELDS) {
    const message = validateField(field, values?.[field])
    if (message) errors[field] = message
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}
