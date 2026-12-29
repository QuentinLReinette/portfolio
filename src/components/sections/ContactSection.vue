<script setup>
import contents from '@/assets/contents.json'
import ContactForm from '@/components/ContactForm.vue'
import ExternalLink from '@/components/ExternalLink.vue'
import { isSafeUrl } from '@/utils/url'

const contact = contents.contact
const profile = contents.profile

const rawEmail = (profile.email || '').trim()
const directEmail = rawEmail.includes('@') ? rawEmail : ''
const linkedinUrl = isSafeUrl(profile.links?.linkedin) ? profile.links.linkedin.trim() : ''
</script>

<template>
  <section id="contact" tabindex="-1" class="contact-section">
    <div class="plate-container contact-grid">
      <div class="contact-intro">
        <h2>{{ contact.title }}</h2>
        <p class="contact-lead">{{ contact.lead }}</p>
        <p v-if="directEmail" class="direct-contact">
          <span class="mono-label">Email direct</span>
          <a :href="`mailto:${directEmail}`" class="text-link direct-email-link">
            {{ directEmail }}
          </a>
        </p>
        <p v-if="linkedinUrl" class="direct-contact">
          <span class="mono-label">Autre canal</span>
          <ExternalLink :href="linkedinUrl" class="text-link direct-email-link">
            LinkedIn
          </ExternalLink>
        </p>
      </div>

      <ContactForm :contact="contact" :direct-email="directEmail" :linkedin-url="linkedinUrl" />
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  padding-top: var(--space-2xl);
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: start;
}

.contact-intro {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0;
}

.contact-lead {
  color: var(--color-ink-muted);
}

.direct-contact {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding-top: 1rem;
  border-top: 1px solid var(--color-hairline);

  span {
    color: var(--color-ink-muted);
  }
}

.direct-email-link {
  font-weight: 500;
  text-decoration: underline;
}

@media (min-width: 900px) {
  .contact-grid {
    grid-template-columns: 0.9fr 1.1fr;
    gap: 4rem;
  }
}
</style>
