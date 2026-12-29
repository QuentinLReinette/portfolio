import '@fontsource/archivo/latin-400.css'
import '@fontsource/archivo/latin-500.css'
import '@fontsource/archivo/latin-600.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')

const cfToken = import.meta.env.VITE_CLOUDFLARE_ANALYTICS_TOKEN?.trim()
if (cfToken && /^[a-f0-9]{32}$/i.test(cfToken)) {
  const script = document.createElement('script')
  script.defer = true
  script.crossOrigin = 'anonymous'
  script.referrerPolicy = 'strict-origin-when-cross-origin'
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  script.dataset.cfBeacon = JSON.stringify({ token: cfToken, spa: true })
  document.body.appendChild(script)
}
