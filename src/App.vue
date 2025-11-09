<script setup>
import { RouterView } from 'vue-router'
import ToDoList from './components/ToDoList.vue';
import HeroSection from './components/Hero.vue';
import AboutSection from './components/About.vue';
import ProjectsSection from './components/Projects.vue';
import ContactSection from './components/Contact.vue';
</script>

<template>
  <HeroSection />

  <AboutSection />

  <ProjectsSection />

  <ContactSection />

  <RouterView />

  <ToDoList />
</template>

<style scoped>
</style>
