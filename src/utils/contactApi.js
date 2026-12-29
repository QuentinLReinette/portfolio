import { isHttpsUrl } from './url.js'

export const REQUEST_TIMEOUT_MS = 15000

export async function submitContactForm(
  { endpoint, values, honeypot = '' },
  {
    fetchImpl = globalThis.fetch,
    controller = new AbortController(),
    timeoutMs = REQUEST_TIMEOUT_MS,
    isOnline = () => typeof navigator === 'undefined' || navigator.onLine !== false,
  } = {},
) {
  if (!isOnline()) {
    return { ok: false, errorKey: 'errorOffline' }
  }

  const trimmedEndpoint = typeof endpoint === 'string' ? endpoint.trim() : ''
  if (!trimmedEndpoint || trimmedEndpoint.includes('[') || !isHttpsUrl(trimmedEndpoint)) {
    return { ok: false, errorKey: 'errorConfig' }
  }

  const toTrimmedString = (value) => (typeof value === 'string' ? value.trim() : '')
  const formData = new FormData()
  formData.append('name', toTrimmedString(values?.name))
  formData.append('email', toTrimmedString(values?.email))
  formData.append('message', toTrimmedString(values?.message))
  if (honeypot) {
    formData.append('_gotcha', honeypot)
  }

  let timedOut = false
  const timer = setTimeout(() => {
    timedOut = true
    controller.abort()
  }, timeoutMs)

  try {
    const response = await fetchImpl(trimmedEndpoint, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })

    if (response.ok) return { ok: true }
    if (response.status === 429) return { ok: false, errorKey: 'errorRateLimit' }
    if (response.status === 400 || response.status === 422) {
      return { ok: false, errorKey: 'errorValidation' }
    }
    return { ok: false, errorKey: 'errorGeneric' }
  } catch (error) {
    if (timedOut) {
      return { ok: false, errorKey: 'errorTimeout' }
    }
    if (error?.name === 'AbortError' || controller.signal.aborted) {
      return { ok: false, aborted: true }
    }
    if (!isOnline()) {
      return { ok: false, errorKey: 'errorOffline' }
    }
    return { ok: false, errorKey: 'errorGeneric' }
  } finally {
    clearTimeout(timer)
  }
}
