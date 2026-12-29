import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  isSafeUrl,
  isHttpsUrl,
  getSafeRepoLinks,
  getProfileExternalLinks,
} from '../../src/utils/url.js'

describe('isSafeUrl', () => {
  it('accepts https, http, and root-relative paths', () => {
    assert.equal(isSafeUrl('https://github.com/QuentinLReinette'), true)
    assert.equal(isSafeUrl('  http://localhost:4173  '), true)
    assert.equal(isSafeUrl('/cv.pdf'), true)
  })

  it('rejects dangerous schemes, protocol-relative URLs, control chars, and invalid values', () => {
    assert.equal(isSafeUrl('javascript:alert(1)'), false)
    assert.equal(isSafeUrl('  javascript:void(0)'), false)
    assert.equal(isSafeUrl('data:text/html,<script>alert(1)</script>'), false)
    assert.equal(isSafeUrl('//evil.example.com'), false)
    assert.equal(isSafeUrl('/\\evil.example.com'), false)
    assert.equal(isSafeUrl('/\t/evil.example.com'), false)
    assert.equal(isSafeUrl('https://example.com/\x00test'), false)
    assert.equal(isSafeUrl('https://'), false)
    assert.equal(isSafeUrl('http://'), false)
    assert.equal(isSafeUrl('ftp://example.com'), false)
    assert.equal(isSafeUrl(''), false)
    assert.equal(isSafeUrl('   '), false)
    assert.equal(isSafeUrl(null), false)
    assert.equal(isSafeUrl(undefined), false)
    assert.equal(isSafeUrl(42), false)
  })
})

describe('isHttpsUrl', () => {
  it('accepts valid https URLs only', () => {
    assert.equal(isHttpsUrl('https://formspree.io/f/abc123'), true)
    assert.equal(isHttpsUrl('  https://example.com/path  '), true)
  })

  it('rejects http, relative paths, control chars, hostless, and empty values', () => {
    assert.equal(isHttpsUrl('http://formspree.io/f/abc123'), false)
    assert.equal(isHttpsUrl('/relative/path'), false)
    assert.equal(isHttpsUrl('https://'), false)
    assert.equal(isHttpsUrl('https://formspree.io/\t/abc'), false)
    assert.equal(isHttpsUrl(''), false)
    assert.equal(isHttpsUrl('   '), false)
    assert.equal(isHttpsUrl(null), false)
  })
})

describe('getSafeRepoLinks', () => {
  it('returns filtered and trimmed repo links from repos array', () => {
    const project = {
      repos: [
        { label: 'Front-end', url: ' https://github.com/user/front ' },
        { url: 'https://github.com/user/api' },
        { label: 'Unsafe', url: 'javascript:alert(1)' },
        null,
      ],
    }
    assert.deepEqual(getSafeRepoLinks(project), [
      { label: 'Front-end', url: 'https://github.com/user/front' },
      { label: 'Code source', url: 'https://github.com/user/api' },
    ])
  })

  it('falls back to repoUrl when repos array is empty or absent', () => {
    assert.deepEqual(getSafeRepoLinks({ repoUrl: ' https://github.com/user/app ' }), [
      { label: 'Code source', url: 'https://github.com/user/app' },
    ])
    assert.deepEqual(getSafeRepoLinks({ repos: [], repoUrl: 'https://github.com/user/app' }), [
      { label: 'Code source', url: 'https://github.com/user/app' },
    ])
  })

  it('returns empty array when no safe repo links exist', () => {
    assert.deepEqual(getSafeRepoLinks({ repoUrl: '//evil.example.com' }), [])
    assert.deepEqual(getSafeRepoLinks({}), [])
    assert.deepEqual(getSafeRepoLinks(null), [])
  })
})

describe('getProfileExternalLinks', () => {
  it('returns only safe profile links in canonical order', () => {
    const links = getProfileExternalLinks({
      github: ' https://github.com/QuentinLReinette ',
      linkedin: 'https://linkedin.com/in/quentin-lucien-reinette',
      cv: '/cv.pdf',
    })
    assert.deepEqual(links, [
      { label: 'GitHub', href: 'https://github.com/QuentinLReinette' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/quentin-lucien-reinette' },
      { label: 'CV (PDF)', href: '/cv.pdf' },
    ])
  })

  it('omits missing or unsafe links', () => {
    const links = getProfileExternalLinks({
      github: 'javascript:void(0)',
      linkedin: 'https://linkedin.com/in/quentin-lucien-reinette',
      cv: '',
    })
    assert.deepEqual(links, [
      { label: 'LinkedIn', href: 'https://linkedin.com/in/quentin-lucien-reinette' },
    ])
    assert.deepEqual(getProfileExternalLinks(null), [])
  })
})
