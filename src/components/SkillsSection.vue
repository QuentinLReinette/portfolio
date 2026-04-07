<template>
  <section class="skills">
    <h2 class="section-title">Compétences</h2>

    <div class="skills-grid">
      <div v-for="skill in skills" :key="skill.name" class="skill-icon" :title="skill.name">
        <i :class="skill.iconClass"></i>
      </div>
    </div>
  </section>
</template>

<script setup>
import contents from '@/assets/contents.json';

const skills = contents.skills.icons;

</script>

<style>
.skills {
  text-align: center;
  margin: 4rem 0;

  .section-title {
    font-size: 2rem;
    color: #ffffff;
    margin-bottom: 2rem;
    font-family: 'Arial', sans-serif;
    /* À adapter à ta police */
  }

  .skills-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2.5rem;
    max-width: 800px;
    margin: 0 auto;
  }

  .skill-icon i {
    font-size: 4rem;
    /* Taille de l'icône, à ajuster */
    transition: transform 0.3s ease;
  }

  /* Petit effet de zoom au survol pour le dynamisme */
  .skill-icon:hover i {
    transform: scale(1.2);
    cursor: pointer;
  }
}
</style>
