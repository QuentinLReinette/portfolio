<script setup>
import ToDoList from '@/components/ToDoList.vue';
import HeroSection from '@/components/Hero.vue';
import AboutSection from '@/components/About.vue';
import ProjectsSection from '@/components/Projects.vue';
import ContactSection from '@/components/Contact.vue';
</script>

<template>
  <header>
    <!-- <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" /> -->
    <div class="wrapper">
      <nav>
        <a href="#">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <a href="#list-input">To-Do List</a>
      </nav>
    </div>
  </header>

  <HeroSection />

  <AboutSection id="about" />

  <ProjectsSection id="projects" />

  <ContactSection id="contact" />

  <RouterView />

  <ToDoList id="ToDoList" />
</template>

<style scoped>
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

  .logo {
    display: block;
    margin: 0 2rem 0 0;
  }

  .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: nowrap;
    flex-direction: row;
  }

  nav {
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
