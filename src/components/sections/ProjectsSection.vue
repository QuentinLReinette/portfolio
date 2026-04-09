<template>
  <section class="projects" id="Projets">
    <h2>{{ projectsContents.title }}</h2>
    <div class="projects-grid">
      <ProjectCard v-for="project in projectsContents.projectsList" :key="project.name">
        <template #title>{{ project.name }}</template>
        <template #description>{{ project.description }}</template>
        <template #link><a :href="project.link" target="_blank" rel="noopener">Voir le projet</a></template>
      </ProjectCard>
    </div>
  </section>
</template>

<script setup>
import contents from '@/assets/contents.json';
import ProjectCard from '@/components/ProjectCard.vue';

const projectsContents = contents.projects;
</script>

<style>
.projects {
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    margin-top: 2rem;
  }
}
</style>
