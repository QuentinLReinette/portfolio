<template>
  <section class="skills section-layout" id="Compétences">
    <h2 class="section-title">Compétences</h2>

    <div class="skills-grid">
      <img
        v-for="skill in skills"
        :key="skill"
        class="skill-icon"
        :title="skill"
        :src="iconsMap[skill.toLowerCase()]"
        :alt="skill"
        width="60"
        height="60"
      />
    </div>
  </section>
</template>

<script setup>
import contents from '@/assets/contents.json'

const skills = contents.skills

let iconsMap = {}
contents.skills.forEach((skill) => {
  const name = skill.toLowerCase().replace(' ', '')
  iconsMap[skill.toLowerCase()] = new URL(`../../assets/icons/${name}.svg`, import.meta.url).href
})
</script>

<style>
.skills {
  .skills-grid {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xl);
    justify-content: center;
    margin: 0 auto;
    max-width: 800px;
  }

  @media (min-width: 768px) {
    .skills-grid {
      display: grid;
      grid-template-rows: repeat(2, auto);
      grid-auto-flow: column;
    }
  }

  .skill-icon {
    transition: transform 0.3s ease;
  }

  .skill-icon:hover {
    transform: scale(1.2);
    cursor: pointer;
  }
}
</style>
