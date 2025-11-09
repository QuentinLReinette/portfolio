<template>
  <section class="about">
    <h2>{{ aboutContents.title }}</h2>
    <p>{{ aboutContents.text }}</p>
  </section>
</template>

<script>
import contents from '@/assets/contents.json';

export default {
  name: 'AboutSection',
  data() {
    const aboutContents = contents.about;
    return {
      aboutContents,
    };
  },
};
</script>

<style scoped>
.about {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
}
</style>
