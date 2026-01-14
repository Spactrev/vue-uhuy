<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { sections as portfolioSections, type PortfolioSection } from './data/sections';

import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import Cover from './components/Cover.vue';
import TableOfContents from './components/TableOfContents.vue';
import Introduction from './components/Introduction.vue';
import AboutMe from './components/AboutMe.vue';
import Projects from './components/Projects.vue';
import Resume from './components/Resume.vue'; // Import Resume component
import Contact from './components/Contact.vue';
import ThankYou from './components/ThankYou.vue';

const activeSectionId = ref(portfolioSections[0]?.id || '');

const activeSectionIndex = computed(() => {
  const index = portfolioSections.findIndex(s => s.id === activeSectionId.value);
  return index > -1 ? index : 0;
});

const activeTheme = computed(() => {
  return portfolioSections[activeSectionIndex.value]?.theme || 'blue';
});

const isLastSection = computed(() => {
  return activeSectionIndex.value === portfolioSections.length - 1;
});

function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

function navigateToNextSection() {
  const nextIndex = activeSectionIndex.value + 1;
  if (nextIndex < portfolioSections.length) {
    const nextSectionId = portfolioSections[nextIndex].id;
    scrollToSection(nextSectionId);
  }
}

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeSectionId.value = entry.target.id;
        }
      });
    },
    { threshold: 0.6 } // 60% of the section must be visible
  );

  document.querySelectorAll('.portfolio-section').forEach((section) => {
    observer.observe(section);
  });
});

// Helper to get component for a section
function getComponentForSection(section: PortfolioSection) {
  if (section.id === 'cover') return Cover;
  if (section.id === 'toc') return TableOfContents;
  if (section.id === 'intro') return Introduction;
  if (section.id === 'about') return AboutMe;
  if (section.id === 'projects') return Projects;
  if (section.id === 'resume') return Resume; // Add Resume component to the mapping
  if (section.id === 'contact') return Contact;
  if (section.id === 'thanks') return ThankYou;
  return null;
}

</script>

<template>
  <main class="portfolio-container" :class="`theme-${activeTheme}`">
    <AppHeader @navigate-next="navigateToNextSection" :is-last-section="isLastSection" />
    <AppFooter />

    <section
      v-for="section in portfolioSections"
      :key="section.id"
      :id="section.id"
      class="portfolio-section vh-screen"
      :class="`theme-${section.theme}`"
    >
      <!-- Dynamically render component or placeholder -->
      <component :is="getComponentForSection(section)" v-if="getComponentForSection(section)" />
      <h2 v-else>{{ section.title }}</h2>
    </section>

  </main>
</template>

<style scoped>
.portfolio-container {
  width: 100%;
  height: 100vh;
  height: 100svh; /* Fallback for older browsers */
  overflow-y: scroll;
  scroll-snap-type: y mandatory;
}

.portfolio-section {
  scroll-snap-align: start;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: var(--pad-y) var(--pad-x);
  padding-top: 120px; /* Add padding to avoid header overlap */
  padding-bottom: 120px; /* Add padding to avoid footer overlap */
}

/* Theme classes define the background and default text color */
.theme-blue {
  background-color: var(--c-blue);
  color: var(--c-cream);
}

.theme-paper {
  background-color: var(--c-paper);
  color: var(--c-ink);
}


/* Placeholder for sections without a component yet */
h2 {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  text-align: center;
}
</style>
