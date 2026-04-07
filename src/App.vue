<script setup>
import ToDoList from '@/components/ToDoList.vue';
import HeaderSection from '@/components/Header.vue';
import HeroSection from '@/components/Hero.vue';
import AboutSection from '@/components/About.vue';
import ProjectsSection from '@/components/Projects.vue';
import SkillsSection from './components/SkillsSection.vue';
import ContactSection from '@/components/Contact.vue';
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
