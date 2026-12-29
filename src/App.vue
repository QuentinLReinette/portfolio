<script setup>
import { ref } from 'vue'
import HeaderSection from '@/components/sections/HeaderSection.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import ProjectsSection from '@/components/sections/ProjectsSection.vue'
import SkillsSection from '@/components/sections/SkillsSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import FooterSection from '@/components/sections/FooterSection.vue'

const isMenuOpen = ref(false)
</script>

<template>
  <a href="#main-content" class="skip-link" :inert="isMenuOpen">Aller au contenu principal</a>

  <HeaderSection v-model:menu-open="isMenuOpen" />

  <main id="main-content" tabindex="-1" :inert="isMenuOpen">
    <HeroSection />
    <ProjectsSection />
    <SkillsSection />
    <AboutSection />
    <ContactSection />
  </main>

  <FooterSection :inert="isMenuOpen" />
</template>
