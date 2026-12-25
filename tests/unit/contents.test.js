import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { isSafeUrl } from '../../src/utils/url.js'

const root = process.cwd()
const contents = JSON.parse(readFileSync(resolve(root, 'src/assets/contents.json'), 'utf8'))
const iconFiles = readdirSync(resolve(root, 'src/assets/icons'))
  .filter((name) => name.endsWith('.svg'))
  .map((name) => name.replace(/\.svg$/, ''))

describe('contents.json integrity', () => {
  it('has unique navigation IDs', () => {
    const ids = contents.navigation.map((item) => item.id)
    assert.equal(new Set(ids).size, ids.length)
  })

  it('has valid non-empty URLs across profile and projects', () => {
    for (const value of Object.values(contents.profile.links || {})) {
      if (value) assert.equal(isSafeUrl(value), true, `Unsafe profile link: ${value}`)
    }

    for (const project of contents.projects.items) {
      if (project.repoUrl) {
        assert.equal(isSafeUrl(project.repoUrl), true, `Unsafe repoUrl on ${project.id}`)
      }
      if (project.demoUrl) {
        assert.equal(isSafeUrl(project.demoUrl), true, `Unsafe demoUrl on ${project.id}`)
      }
      for (const repo of project.repos || []) {
        assert.equal(isSafeUrl(repo.url), true, `Unsafe repo URL on ${project.id}: ${repo.url}`)
      }
    }
  })

  it('has unique project IDs, indices, and required dossier fields', () => {
    const items = contents.projects.items
    assert.ok(items.length > 0)

    const ids = items.map((p) => p.id)
    const indices = items.map((p) => p.index)
    assert.equal(new Set(ids).size, ids.length)
    assert.equal(new Set(indices).size, indices.length)

    for (const project of items) {
      assert.ok(project.name.trim().length > 0, `Missing name on ${project.id}`)
      assert.ok(project.summary.trim().length > 0, `Missing summary on ${project.id}`)
      assert.ok(project.role.trim().length > 0, `Missing role on ${project.id}`)
      assert.ok(project.stack.length > 0, `Empty stack on ${project.id}`)
      assert.ok(project.architecture.length > 0, `Empty architecture on ${project.id}`)
    }
  })

  it('maps every skill icon to an existing SVG with no orphan skill SVGs', () => {
    const usedIcons = new Set([
      ...contents.skills.groups.flatMap((g) => g.items.map((i) => i.icon)),
      ...(contents.skills.secondary?.items || []).map((i) => i.icon),
    ])

    for (const icon of usedIcons) {
      assert.ok(iconFiles.includes(icon), `Missing SVG icon: src/assets/icons/${icon}.svg`)
    }

    const themeIcons = new Set(['sun', 'moon'])
    const orphanIcons = iconFiles.filter((file) => !themeIcons.has(file) && !usedIcons.has(file))
    assert.deepEqual(orphanIcons, [], `Unused skill SVGs found: ${orphanIcons.join(', ')}`)
  })
})
