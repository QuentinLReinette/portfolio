import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { isSafeUrl } from '../../src/utils/url.js'

describe('isSafeUrl', () => {
  it('accepts https, http, and root-relative paths', () => {
    assert.equal(isSafeUrl('https://github.com/QuentinLReinette'), true)
    assert.equal(isSafeUrl('  http://localhost:4173  '), true)
    assert.equal(isSafeUrl('/cv.pdf'), true)
  })

  it('rejects dangerous schemes, protocol-relative URLs, and invalid values', () => {
    assert.equal(isSafeUrl('javascript:alert(1)'), false)
    assert.equal(isSafeUrl('  javascript:void(0)'), false)
    assert.equal(isSafeUrl('data:text/html,<script>alert(1)</script>'), false)
    assert.equal(isSafeUrl('//evil.example.com'), false)
    assert.equal(isSafeUrl('ftp://example.com'), false)
    assert.equal(isSafeUrl(''), false)
    assert.equal(isSafeUrl('   '), false)
    assert.equal(isSafeUrl(null), false)
    assert.equal(isSafeUrl(undefined), false)
    assert.equal(isSafeUrl(42), false)
  })
})
