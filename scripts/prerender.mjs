import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const root = process.cwd()
const ssrOutDir = resolve(root, 'dist-ssr')
const htmlPath = resolve(root, 'dist/index.html')

try {
  await build({
    build: {
      ssr: 'src/entry-server.js',
      outDir: 'dist-ssr',
      emptyOutDir: true,
    },
    logLevel: 'silent',
  })

  const entryUrl = pathToFileURL(resolve(ssrOutDir, 'entry-server.js')).href
  const { render } = await import(entryUrl)
  const appHtml = await render()

  const html = readFileSync(htmlPath, 'utf8')
  const marker = '<div id="app"></div>'
  if (!html.includes(marker)) {
    throw new Error(`Prerender marker "${marker}" not found in dist/index.html`)
  }

  writeFileSync(htmlPath, html.replace(marker, `<div id="app">${appHtml}</div>`))
  console.log(`Prerendered dist/index.html (${appHtml.length} chars of HTML)`)
} finally {
  rmSync(ssrOutDir, { recursive: true, force: true })
}
