<script setup>
import ToDoList from '@/components/ToDoList.vue';
import HeaderSection from '@/components/HeaderSection.vue';
import HeroSection from '@/components/HeroSection.vue';
import AboutSection from '@/components/AboutSection.vue';
import ProjectsSection from '@/components/ProjectsSection.vue';
import SkillsSection from './components/SkillsSection.vue';
import ContactSection from '@/components/ContactSection.vue';
</script>

<template>
  <HeaderSection />

  <HeroSection />

  <AboutSection />

  <SkillsSection />

  <ProjectsSection />

  <ContactSection />

  <RouterView />

  <ToDoList />
</template>

<style>

</style>
