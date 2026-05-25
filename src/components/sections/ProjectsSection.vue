<template>
  <section class="projects section-layout" id="Projets">
    <h2>{{ projectsContents.title }}</h2>
    <div class="projects-grid">
      <ProjectCard
        v-for="project in projectsContents.projectsList"
        :key="project.name"
        :link="project.link"
      >
        <template #title>{{ project.name }}</template>
        <template #description>{{ project.description }}</template>
        <template #link>Voir le projet</template>
      </ProjectCard>
    </div>
  </section>
</template>

<script setup>
import contents from '@/assets/contents.json'
import ProjectCard from '@/components/ProjectCard.vue'

const projectsContents = contents.projects
</script>

<style>
.projects {
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: var(--space-lg);
    margin-top: var(--space-lg);
  }
}
</style>
