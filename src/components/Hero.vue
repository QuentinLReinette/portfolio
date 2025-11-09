<template>
  <section class="hero">
    <h1>{{ heroContents.title }}</h1>
    <p>{{ heroContents.subtitle }}</p>
  </section>
</template>

<script>
import contents from '@/assets/contents.json';

export default {
  name: 'HeroSection',
  data() {
    const heroContents = contents.hero;
    return {
      heroContents,
    };
  },
};
</script>

<style scoped>
.hero {
  text-align: center;
  padding: 4rem 2rem;
  background-color: var(--color-accent);
  color: var(--color-on-accent);
}
</style>
