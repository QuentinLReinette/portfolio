function hasAsciiControlChar(value) {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i)
    if (code <= 0x1f || code === 0x7f) return true
  }
  return false
}

function parseHttpUrl(trimmed) {
  try {
    const parsed = new URL(trimmed)
    if ((parsed.protocol === 'https:' || parsed.protocol === 'http:') && parsed.hostname) {
      return parsed
    }
    return null
  } catch {
    return null
  }
}

export function isSafeUrl(url) {
  if (typeof url !== 'string') return false
  const trimmed = url.trim()
  if (!trimmed || hasAsciiControlChar(trimmed)) return false
  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//') && !trimmed.startsWith('/\\')
  }
  return parseHttpUrl(trimmed) !== null
}

export function isHttpsUrl(url) {
  if (typeof url !== 'string') return false
  const trimmed = url.trim()
  if (!trimmed || hasAsciiControlChar(trimmed)) return false
  return parseHttpUrl(trimmed)?.protocol === 'https:'
}

export function getSafeRepoLinks(project) {
  if (Array.isArray(project?.repos) && project.repos.length > 0) {
    return project.repos
      .filter((repo) => repo && isSafeUrl(repo.url))
      .map((repo) => ({
        label: repo.label || 'Code source',
        url: repo.url.trim(),
      }))
  }
  if (isSafeUrl(project?.repoUrl)) {
    return [{ label: 'Code source', url: project.repoUrl.trim() }]
  }
  return []
}

export function getProfileExternalLinks(links) {
  const { github, linkedin, cv } = links || {}
  return [
    isSafeUrl(github) ? { label: 'GitHub', href: github.trim() } : null,
    isSafeUrl(linkedin) ? { label: 'LinkedIn', href: linkedin.trim() } : null,
    isSafeUrl(cv) ? { label: 'CV (PDF)', href: cv.trim() } : null,
  ].filter(Boolean)
}
