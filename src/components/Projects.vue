<script setup lang="ts">
import { ref } from 'vue';
import { useAppear } from '../composables/useAppear';

// Placeholder data for projects
// In a real application, this would likely come from a CMS or a dedicated data file.
const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with a modern, responsive design, built with Vue and a Laravel backend.',
    imageUrl: 'https://picsum.photos/seed/project1/800/600',
    tags: ['Vue.js', 'TypeScript', 'Laravel', 'MySQL'],
  },
  {
    title: 'NLP Text Analyzer',
    description: 'A web-based tool for analyzing text sentiment and classifying content using Python and NLP libraries.',
    imageUrl: 'https://picsum.photos/seed/project2/800/600',
    tags: ['Python', 'Flask', 'NLTK', 'Vue.js'],
  },
  {
    title: 'Server Monitoring Dashboard',
    description: 'A real-time dashboard to monitor server health and performance, featuring live charts and alerts.',
    imageUrl: 'https://picsum.photos/seed/project3/800/600',
    tags: ['Vue.js', 'Node.js', 'WebSockets', 'Chart.js'],
  },
    {
    title: 'Personal Blog Engine',
    description: 'A lightweight and fast personal blog built with a static site generator and deployed on Netlify.',
    imageUrl: 'https://picsum.photos/seed/project4/800/600',
    tags: ['Vue.js', 'Nuxt.js', 'Markdown', 'SSG'],
  },
];

const projectsContainerRef = ref(null);
const { isVisible } = useAppear(projectsContainerRef, { threshold: 0.1 });
</script>

<template>
  <div class="projects-container" ref="projectsContainerRef">
    <h2
      class="section-title will-appear"
      :class="{ 'is-visible': isVisible }"
    >
      Featured Projects
    </h2>
    <div class="projects-grid">
      <div
        v-for="(project, index) in projects"
        :key="project.title"
        class="project-card will-appear"
        :class="{ 'is-visible': isVisible }"
        :style="{ '--delay': `${index * 0.15}s` }"
      >
        <div class="card-image">
          <img :src="project.imageUrl" :alt="`A screenshot of the ${project.title} project`" />
        </div>
        <div class="card-content">
          <h3 class="card-title">{{ project.title }}</h3>
          <p class="card-description">{{ project.description }}</p>
          <div class="card-tags">
            <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.projects-container {
  width: 100%;
  max-width: 1400px; /* Wider max-width for project grid */
  color: var(--c-ink);
  text-align: center;
}

.section-title {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  margin-bottom: 4rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2.5rem;
}

.project-card {
  background-color: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease-out, box-shadow 0.3s ease-out;
  text-align: left;
  display: flex;
  flex-direction: column;
}

@media (hover: hover) {
  .project-card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.2);
  }
}

.card-image {
  width: 100%;
  height: 220px;
  overflow: hidden;
  background-color: var(--c-blue-soft);
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.project-card:hover .card-image img {
  transform: scale(1.05);
}

.card-content {
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.card-title {
  font-family: var(--font-display);
  font-size: 1.75rem;
  margin: 0 0 0.75rem;
  color: var(--c-ink);
}

.card-description {
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.6;
  color: #4A5568; /* Slightly muted text */
  flex-grow: 1;
  margin-bottom: 1.5rem;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: auto; /* Pushes tags to the bottom */
}

.tag {
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 600;
  background-color: var(--c-blue-soft);
  color: var(--c-blue);
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
}
</style>
