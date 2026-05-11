<template>
  <section class="hero">
    <h1>{{ heroContents.title }}</h1>
    <p>{{ heroContents.subtitle }}</p>
  </section>
</template>

<script setup>
import contents from '@/assets/contents.json';

const heroContents = contents.hero;
</script>

<style>

</style>
