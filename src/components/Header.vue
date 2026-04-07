<template>
  <header>
    <!-- <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" /> -->
    <div class="wrapper">
      <nav>
        <a v-for="section in sections" :key="section.id" :href="section.href" @click.prevent="scrollTo(section.id)">
          {{ section.label }}
        </a>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  name: "HeaderSection",
  data() {
    return {
      sections: []
    }
  },
  methods: {
    scrollTo(id) {
      const el = document.getElementById(id) || document.querySelector(`section.${id}`);
      if (el) {
        // Offset by 100 pixels (roughly a few cm) to account for the sticky header and some space
        const y = el.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  },
  mounted() {
    setTimeout(() => {
      const sectionElements = document.querySelectorAll('section');
      this.sections = Array.from(sectionElements).map(sec => {
        const hash = sec.id ? `#${sec.id}` : '#';
        const rawName = sec.id || sec.className || 'Home';
        const label = rawName.charAt(0).toUpperCase() + rawName.slice(1);
        return {
          id: rawName,
          href: hash,
          label: label
        };
      });
    }, 100);
  }
}
</script>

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
