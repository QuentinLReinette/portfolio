import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')

const cfToken = import.meta.env.VITE_CLOUDFLARE_ANALYTICS_TOKEN?.trim()
if (cfToken && /^[a-f0-9]{32}$/i.test(cfToken)) {
  const script = document.createElement('script')
  script.defer = true
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  script.dataset.cfBeacon = JSON.stringify({ token: cfToken, spa: true })
  document.body.appendChild(script)
}
