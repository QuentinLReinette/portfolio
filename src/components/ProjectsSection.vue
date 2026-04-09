<template>
  <section class="projects" id="Projets">
    <h2>{{ projectsContents.title }}</h2>
    <ul>
      <li v-for="project in projectsContents.projectsList" :key="project.name">
        <h3>{{ project.name }}</h3>
        <p>{{ project.description }}</p>
        <a :href="project.link" target="_blank" rel="noopener">Voir le projet</a>
      </li>
    </ul>
  </section>
</template>

<script setup>
import contents from '@/assets/contents.json';

const projectsContents = contents.projects;
</script>

<style>
.projects {
  ul {
    list-style: none;
    padding: 0;
  }
}
</style>
