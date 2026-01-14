<script setup lang="ts">
import { ref } from 'vue';
import { useAppear } from '../composables/useAppear';

// --- Data for the resume section ---
const education = [
  {
    institution: 'Universitas Pendidikan Ganesha',
    degree: 'S1 Pendidikan Teknik Informatika',
    period: '2021 – Present',
  },
];

const experience = [
  {
    company: 'Universitas Udayana',
    role: 'Web Developer (Internship)',
    period: 'Nov 2023 – Jan 2024',
    description: 'Developed and maintained features for the university\'s information systems using Laravel, focusing on backend logic and database management.',
  },
];

const skills = {
  languages: ['JavaScript (ES6+)', 'TypeScript', 'PHP', 'Python'],
  frameworks: ['Vue.js', 'Nuxt.js', 'Laravel', 'Flask'],
  databases: ['MySQL', 'PostgreSQL', 'MongoDB'],
  tools: ['Git', 'Docker', 'Vite', 'Linux', 'Figma'],
};

const resumeContainerRef = ref(null);
const { isVisible } = useAppear(resumeContainerRef, { threshold: 0.1 });
</script>

<template>
  <div class="resume-container" ref="resumeContainerRef">
    <h2
      class="section-title will-appear"
      :class="{ 'is-visible': isVisible }"
    >
      My Resume
    </h2>

    <div class="resume-layout">
      <!-- Left Column: Experience & Education -->
      <div
        class="resume-main will-appear"
        :class="{ 'is-visible': isVisible }"
        :style="{ '--delay': '0.1s' }"
      >
        <div class="resume-section">
          <h3 class="resume-section-title">Experience</h3>
          <div v-for="job in experience" :key="job.company" class="resume-item">
            <div class="item-header">
              <h4 class="item-title">{{ job.role }}</h4>
              <span class="item-period">{{ job.period }}</span>
            </div>
            <p class="item-subtitle">{{ job.company }}</p>
            <p class="item-description">{{ job.description }}</p>
          </div>
        </div>

        <div class="resume-section">
          <h3 class="resume-section-title">Education</h3>
          <div v-for="edu in education" :key="edu.institution" class="resume-item">
            <div class="item-header">
              <h4 class="item-title">{{ edu.institution }}</h4>
              <span class="item-period">{{ edu.period }}</span>
            </div>
            <p class="item-subtitle">{{ edu.degree }}</p>
          </div>
        </div>
      </div>

      <!-- Right Column: Skills -->
      <div
        class="resume-sidebar will-appear"
        :class="{ 'is-visible': isVisible }"
        :style="{ '--delay': '0.2s' }"
      >
        <div class="skills-section">
          <h3 class="resume-section-title">Skills</h3>
          <div v-for="(skillList, category) in skills" :key="category" class="skills-category">
            <h5>{{ category.replace(/_/g, ' & ') }}</h5>
            <div class="skills-tag-list">
              <span v-for="skill in skillList" :key="skill" class="skill-tag">{{ skill }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.resume-container {
  width: 100%;
  max-width: 1200px;
  color: var(--c-ink);
}

.section-title {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  text-align: center;
  margin-bottom: 4rem;
  text-transform: uppercase;
}

.resume-layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 3rem;
}

@media (max-width: 900px) {
  .resume-layout {
    grid-template-columns: 1fr;
  }
  .resume-sidebar {
    padding-top: 2rem;
    border-top: 1px solid var(--c-blue-soft);
    border-left: none;
    padding-left: 0;
  }
}

.resume-main {
    padding-right: 3rem;
    border-right: 1px solid var(--c-blue-soft);
}

.resume-section {
  margin-bottom: 3rem;
}

.resume-section-title {
  font-family: var(--font-display);
  font-size: 1.2rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--c-ink);
  margin-bottom: 2rem;
}

.resume-item + .resume-item {
  margin-top: 2.5rem;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
}

.item-title {
  font-family: var(--font-body);
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--c-ink);
  margin: 0;
}

.item-period {
  font-family: var(--font-body);
  font-size: 0.9rem;
  color: #718096; /* Gray-500 */
  font-weight: 500;
  flex-shrink: 0;
}

.item-subtitle {
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 1.1rem;
  margin: 0 0 0.75rem;
  color: #4A5568; /* Gray-600 */
}

.item-description {
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.65;
  color: #4A5568; /* Gray-600 */
  margin: 0;
}

/* Skills Sidebar */
.skills-section {
  position: sticky;
  top: 120px;
}

.skills-category {
  margin-bottom: 2rem;
}

.skills-category h5 {
  font-family: var(--font-display);
  font-size: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 1rem;
  color: var(--c-ink);
}

.skills-tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.skill-tag {
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 500;
  background-color: #EDF2F7; /* Gray-200 */
  color: #4A5568; /* Gray-700 */
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  transition: all 0.2s ease-in-out;
}

.skill-tag:hover {
    background-color: var(--c-blue-soft);
    color: var(--c-blue);
    transform: translateY(-2px);
}

/* Mobile adjustments */
@media (max-width: 900px) {
    .resume-main {
        border-right: none;
        padding-right: 0;
    }
}

</style>
