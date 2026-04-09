<script setup>
import ToDoList from '@/components/ToDoList.vue';
import HeaderSection from '@/components/sections/HeaderSection.vue';
import HeroSection from '@/components/sections/HeroSection.vue';
import AboutSection from '@/components/sections/AboutSection.vue';
import ProjectsSection from '@/components/sections/ProjectsSection.vue';
import SkillsSection from '@/components/sections/SkillsSection.vue';
import ContactSection from '@/components/sections/ContactSection.vue';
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
