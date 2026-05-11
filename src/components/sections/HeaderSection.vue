<template>
  <header>
    <nav>
      <a v-for="section in sections" :key="section.id" :href="section.href" @click.prevent="scrollTo(section.id)">
        {{ section.label }}
      </a>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const sections = ref([]);

function scrollTo(id) {
  const el = document.getElementById(id) || document.querySelector(`section.${id}`);
  if (el) {
    // offset by 100 pixels to account for the sticky header and some space
    const y = el.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
};

onMounted(() => {
  setTimeout(() => {
    const sectionElements = document.querySelectorAll('section');
    sections.value = Array.from(sectionElements).map(sec => {
      const hash = sec.id ? `#${sec.id}` : '#';
      const rawName = sec.id || sec.className;
      const label = sec.className == 'hero' ? 'Accueil' : rawName.charAt(0).toUpperCase() + rawName.slice(1);
      return {
        id: rawName,
        href: hash,
        label: label
      };
    });
  }, 100);
});
</script>

<style>
header {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  line-height: 1.5;
  max-height: 100vh;
  display: flex;
  justify-content: center;
  background-color: #19192a;
  z-index: 100;
  width: 100vw;
  margin-left: calc(-50vw + 50%);
  margin-right: calc(-50vw + 50%);
  padding: 1rem 0;

  nav {
    display: flex;
    place-items: flex-start;
    flex-wrap: nowrap;
    flex-direction: row;
    font-size: 1rem;
    text-align: left;
    margin-left: -1rem;
    padding: 1rem 0;
    margin-top: 1rem;

    a {
      display: inline-block;
      padding: 0 1rem;
      color: inherit;
      text-decoration: none;
    }

    a:not(:first-child) {
      border-left: 1px solid rgba(60, 60, 60, 0.29);
    }

    a:hover {
      color: #fff;
    }
  }
}
</style>
