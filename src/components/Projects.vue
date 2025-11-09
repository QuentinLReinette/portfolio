<template>
  <section class="projects">
    <h2>{{ projectsContents.title }}</h2>
    <ul>
      <li v-for="project in projectsContents.projects" :key="project.name">
        <h3>{{ project.name }}</h3>
        <p>{{ project.description }}</p>
        <a :href="project.link" target="_blank" rel="noopener">View Project</a>
      </li>
    </ul>
  </section>
</template>

<script>
import contents from '@/assets/contents.json';

export default {
  name: 'ProjectsSection',
  data() {
    const projectsContents = contents.projects;
    return {
      projectsContents,
    };
  },
};
</script>

<style scoped>
.projects {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}
</style>
