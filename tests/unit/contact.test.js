import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  MAX_NAME_LENGTH,
  MAX_EMAIL_LENGTH,
  MIN_MESSAGE_LENGTH,
  MAX_MESSAGE_LENGTH,
  validateField,
  validateContactForm,
} from '../../src/utils/contactValidation.js'
import { submitContactForm } from '../../src/utils/contactApi.js'

describe('validateField', () => {
  it('validates name bounds and required check', () => {
    assert.equal(validateField('name', ''), 'Le nom est requis')
    assert.equal(validateField('name', '   '), 'Le nom est requis')
    assert.equal(
      validateField('name', 'a'.repeat(MAX_NAME_LENGTH + 1)),
      `Le nom ne peut pas dépasser ${MAX_NAME_LENGTH} caractères`,
    )
    assert.equal(validateField('name', 'a'.repeat(MAX_NAME_LENGTH)), '')
    assert.equal(validateField('name', '  Quentin  '), '')
  })

  it('validates email format, bounds, and required check', () => {
    assert.equal(validateField('email', ''), "L'email est requis")
    assert.equal(validateField('email', '   '), "L'email est requis")
    assert.equal(validateField('email', 'not-an-email'), 'Veuillez saisir une adresse email valide')
    assert.equal(validateField('email', 'user@domain.c'), 'Veuillez saisir une adresse email valide')
    assert.equal(validateField('email', 'user@..com'), 'Veuillez saisir une adresse email valide')
    assert.equal(
      validateField('email', 'user@domain..com'),
      'Veuillez saisir une adresse email valide',
    )
    assert.equal(
      validateField('email', `${'a'.repeat(MAX_EMAIL_LENGTH)}@example.com`),
      `L'email ne peut pas dépasser ${MAX_EMAIL_LENGTH} caractères`,
    )
    assert.equal(validateField('email', '  quentin@example.fr  '), '')
  })

  it('validates message min/max bounds and required check', () => {
    assert.equal(validateField('message', ''), 'Le message est requis')
    assert.equal(validateField('message', '   '), 'Le message est requis')
    assert.equal(
      validateField('message', '123456789'),
      `Le message doit contenir au moins ${MIN_MESSAGE_LENGTH} caractères`,
    )
    assert.equal(
      validateField('message', 'a'.repeat(MAX_MESSAGE_LENGTH + 1)),
      `Le message ne peut pas dépasser ${MAX_MESSAGE_LENGTH} caractères`,
    )
    assert.equal(validateField('message', 'a'.repeat(MIN_MESSAGE_LENGTH)), '')
    assert.equal(validateField('message', 'a'.repeat(MAX_MESSAGE_LENGTH)), '')
  })

  it('returns empty string for unknown fields', () => {
    assert.equal(validateField('unknown', ''), '')
  })
})

describe('validateContactForm', () => {
  it('returns valid: true for a valid payload', () => {
    const result = validateContactForm({
      name: 'Quentin',
      email: 'quentin@example.fr',
      message: 'Bonjour, je souhaite discuter dune alternance.',
    })
    assert.equal(result.valid, true)
    assert.deepEqual(result.errors, {})
  })

  it('aggregates errors for invalid fields', () => {
    const result = validateContactForm({
      name: '   ',
      email: 'bad',
      message: 'court',
    })
    assert.equal(result.valid, false)
    assert.deepEqual(Object.keys(result.errors), ['name', 'email', 'message'])
  })
})

describe('submitContactForm', () => {
  const validValues = {
    name: ' Quentin ',
    email: ' quentin@example.fr ',
    message: ' Bonjour, message suffisamment long. ',
  }

  it('submits trimmed FormData and returns ok: true on 200', async () => {
    let capturedUrl = null
    let capturedOptions = null

    const result = await submitContactForm(
      { endpoint: 'https://formspree.io/f/test123', values: validValues },
      {
        fetchImpl: async (url, options) => {
          capturedUrl = url
          capturedOptions = options
          return { ok: true, status: 200 }
        },
        isOnline: () => true,
      },
    )

    assert.deepEqual(result, { ok: true })
    assert.equal(capturedUrl, 'https://formspree.io/f/test123')
    assert.equal(capturedOptions.method, 'POST')
    assert.equal(capturedOptions.body.get('name'), 'Quentin')
    assert.equal(capturedOptions.body.get('email'), 'quentin@example.fr')
    assert.equal(capturedOptions.body.get('message'), 'Bonjour, message suffisamment long.')
    assert.equal(capturedOptions.body.get('_gotcha'), null)
  })

  it('appends _gotcha when honeypot is non-empty', async () => {
    let capturedBody = null

    const result = await submitContactForm(
      { endpoint: 'https://formspree.io/f/test123', values: validValues, honeypot: 'bot-trap' },
      {
        fetchImpl: async (_url, options) => {
          capturedBody = options.body
          return { ok: true, status: 200 }
        },
        isOnline: () => true,
      },
    )

    assert.deepEqual(result, { ok: true })
    assert.equal(capturedBody.get('_gotcha'), 'bot-trap')
  })

  it('maps HTTP error statuses to error keys', async () => {
    for (const [status, expected] of [
      [429, 'errorRateLimit'],
      [400, 'errorValidation'],
      [422, 'errorValidation'],
      [500, 'errorGeneric'],
    ]) {
      const result = await submitContactForm(
        { endpoint: 'https://formspree.io/f/test123', values: validValues },
        {
          fetchImpl: async () => ({ ok: false, status }),
          isOnline: () => true,
        },
      )
      assert.deepEqual(result, { ok: false, errorKey: expected })
    }
  })

  it('returns errorOffline when offline', async () => {
    const result = await submitContactForm(
      { endpoint: 'https://formspree.io/f/test123', values: validValues },
      { isOnline: () => false },
    )
    assert.deepEqual(result, { ok: false, errorKey: 'errorOffline' })
  })

  it('returns errorConfig for missing, placeholder, or non-https endpoints', async () => {
    for (const endpoint of ['', '   ', 'https://formspree.io/f/[id]', 'http://formspree.io/f/abc']) {
      const result = await submitContactForm(
        { endpoint, values: validValues },
        { isOnline: () => true },
      )
      assert.deepEqual(result, { ok: false, errorKey: 'errorConfig' })
    }
  })

  it('returns errorTimeout when request exceeds timeoutMs', async () => {
    const result = await submitContactForm(
      { endpoint: 'https://formspree.io/f/test123', values: validValues },
      {
        timeoutMs: 15,
        isOnline: () => true,
        fetchImpl: (_url, { signal }) =>
          new Promise((_resolve, reject) => {
            signal.addEventListener('abort', () => {
              const err = new Error('Aborted')
              err.name = 'AbortError'
              reject(err)
            })
          }),
      },
    )

    assert.deepEqual(result, { ok: false, errorKey: 'errorTimeout' })
  })

  it('returns aborted: true when externally aborted', async () => {
    const controller = new AbortController()
    const promise = submitContactForm(
      { endpoint: 'https://formspree.io/f/test123', values: validValues },
      {
        controller,
        timeoutMs: 5000,
        isOnline: () => true,
        fetchImpl: (_url, { signal }) =>
          new Promise((_resolve, reject) => {
            signal.addEventListener('abort', () => {
              const err = new Error('Aborted')
              err.name = 'AbortError'
              reject(err)
            })
          }),
      },
    )

    controller.abort()
    const result = await promise
    assert.deepEqual(result, { ok: false, aborted: true })
  })

  it('returns aborted: true when externally aborted with a custom reason', async () => {
    const controller = new AbortController()
    const promise = submitContactForm(
      { endpoint: 'https://formspree.io/f/test123', values: validValues },
      {
        controller,
        timeoutMs: 5000,
        isOnline: () => true,
        fetchImpl: (_url, { signal }) =>
          new Promise((_resolve, reject) => {
            signal.addEventListener('abort', () => {
              reject(signal.reason)
            })
          }),
      },
    )

    controller.abort('unmount')
    const result = await promise
    assert.deepEqual(result, { ok: false, aborted: true })
  })

  it('coerces non-string values safely to empty strings in FormData', async () => {
    let capturedBody = null

    const result = await submitContactForm(
      {
        endpoint: 'https://formspree.io/f/test123',
        values: { name: 123, email: null, message: undefined },
      },
      {
        fetchImpl: async (_url, options) => {
          capturedBody = options.body
          return { ok: true, status: 200 }
        },
        isOnline: () => true,
      },
    )

    assert.deepEqual(result, { ok: true })
    assert.equal(capturedBody.get('name'), '')
    assert.equal(capturedBody.get('email'), '')
    assert.equal(capturedBody.get('message'), '')
  })

  it('returns errorGeneric on unexpected network failure while online', async () => {
    const result = await submitContactForm(
      { endpoint: 'https://formspree.io/f/test123', values: validValues },
      {
        fetchImpl: async () => {
          throw new TypeError('Failed to fetch')
        },
        isOnline: () => true,
      },
    )

    assert.deepEqual(result, { ok: false, errorKey: 'errorGeneric' })
  })

  it('returns errorOffline when network drops mid-request', async () => {
    let online = true
    const result = await submitContactForm(
      { endpoint: 'https://formspree.io/f/test123', values: validValues },
      {
        fetchImpl: async () => {
          online = false
          throw new TypeError('NetworkError')
        },
        isOnline: () => online,
      },
    )

    assert.deepEqual(result, { ok: false, errorKey: 'errorOffline' })
  })
})
