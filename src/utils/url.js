export function isSafeUrl(url) {
  if (typeof url !== 'string') return false
  const trimmed = url.trim()
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    (trimmed.startsWith('/') && !trimmed.startsWith('//'))
  )
}
