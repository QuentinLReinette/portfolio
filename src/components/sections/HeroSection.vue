<template>
  <section class="hero section-layout" id="Accueil">
    <img :src="profileImage" alt="Photo de profil" />
    <h1>{{ heroContents.title }}</h1>
    <p>{{ heroContents.subtitle }}</p>
  </section>
</template>

<script setup>
import contents from '@/assets/contents.json'
import profileImage from '@/assets/photo.webp'

const heroContents = contents.hero
</script>

<style>
.hero {
  img {
    height: 10rem;
    border-radius: var(--radius-full);
  }
}
</style>
