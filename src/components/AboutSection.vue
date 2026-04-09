<template>
  <section class="about">
    <h2>{{ aboutContents.title }}</h2>
    <p>{{ aboutContents.text }}</p>
  </section>
</template>

<script setup>
import contents from '@/assets/contents.json';

const aboutContents = contents.about;

</script>

<style>

</style>
