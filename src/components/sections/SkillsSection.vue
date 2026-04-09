<template>
  <section class="skills" id="Compétences">
    <h2 class="section-title">Compétences</h2>

    <div class="skills-grid">
      <img v-for="skill in skills" :key="skill" class="skill-icon" :title="skill"
        :src="iconsMap[skill.toLowerCase()]" />
    </div>
  </section>
</template>

<script setup>
import contents from '@/assets/contents.json';

const skills = contents.skills;

let iconsMap = {};
contents.skills.forEach(skill => {
  iconsMap[skill.toLowerCase()] = new URL(`../../assets/icons/${skill.toLowerCase()}.svg`, import.meta.url).href;
});

</script>

<style>
.skills {
  .skills-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2.5rem;
    max-width: 500px;
    margin: 0 auto;
  }

  .skill-icon {
    width: 60px;
    transition: transform 0.3s ease;
  }

  /* Petit effet de zoom au survol pour le dynamisme */
  .skill-icon:hover {
    transform: scale(1.2);
    cursor: pointer;
  }
}
</style>
