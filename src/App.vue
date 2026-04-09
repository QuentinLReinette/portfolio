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

  <AboutSection id="about" />

  <SkillsSection id="skills" />

  <ProjectsSection id="projects" />

  <ContactSection id="contact" />

  <RouterView />

  <ToDoList id="ToDoList" />
</template>

<style>

</style>
