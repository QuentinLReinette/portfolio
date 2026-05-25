<template>
  <section class="about section-layout" id="À propos">
    <h2>{{ aboutContents.title }}</h2>
    <p>{{ aboutContents.text }}</p>
  </section>
</template>

<script setup>
import contents from '@/assets/contents.json'

const aboutContents = contents.about
</script>

<style>
.about {
  display: flex;
  flex-direction: column;
  align-items: center;

  p {
    width: 100%;
    text-align: left;
  }

  @media (min-width: 768px) {
    p {
      width: 80%;
    }
  }
}
</style>
