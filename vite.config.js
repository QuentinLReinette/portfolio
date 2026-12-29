import { createHash } from 'node:crypto'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

function cspPlugin() {
  return {
    name: 'inject-build-csp',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const match = html.match(/<script>([\s\S]*?)<\/script>/)
        if (!match) {
          throw new Error('inject-build-csp: inline theme <script> not found in index.html')
        }
        const scriptHash = createHash('sha256').update(match[1], 'utf8').digest('base64')
        const csp = [
          "default-src 'self'",
          `script-src 'self' https://static.cloudflareinsights.com 'sha256-${scriptHash}'`,
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data:",
          "font-src 'self'",
          "connect-src 'self' https://formspree.io https://cloudflareinsights.com",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self' https://formspree.io",
        ].join('; ')

        return {
          html,
          tags: [
            {
              tag: 'meta',
              attrs: {
                'http-equiv': 'Content-Security-Policy',
                content: csp,
              },
              injectTo: 'head-prepend',
            },
          ],
        }
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [vue(), vueDevTools(), cspPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    assetsInlineLimit(filePath) {
      if (/(?:^|[\\/])(sun|moon)\.svg$/.test(filePath)) return true
      if (filePath.endsWith('.svg')) return false
      return undefined
    },
  },
})
