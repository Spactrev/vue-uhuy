<script setup lang="ts">
import { ref } from 'vue';
import { useAppear } from '../composables/useAppear';

const highlights = [
  'WEB DEVELOPMENT',
  'NLP & TEXT CLASSIFICATION',
  'DEPLOYMENT & SERVER CONFIGURATION',
  'DATA PROCESSING & RESEARCH',
];

const introContainerRef = ref(null);
const { isVisible } = useAppear(introContainerRef);
</script>

<template>
  <div class="intro-container" ref="introContainerRef">
    <div class="intro-text will-appear" :class="{ 'is-visible': isVisible }">
      <h2 class="section-title">INTRODUCTION</h2>
      <p>
        Hello! I'm Fikri Ahmad Syammada. I build robust web applications and delve into Natural Language Processing (NLP) to solve real-world challenges. My passion lies in creating clean, secure, and scalable systems, backed by valid, data-driven insights.
      </p>
    </div>
    <div class="intro-highlights">
      <ul>
        <li
          v-for="(highlight, index) in highlights"
          :key="highlight"
          class="highlight-item will-appear"
          :class="{ 'is-visible': isVisible }"
          :style="{ '--delay': `${0.2 + index * 0.1}s` }"
        >
          <span class="highlight-number">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3 class="highlight-text">{{ highlight }}</h3>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.intro-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: center;
  width: 100%;
  max-width: 1200px;
}

@media (min-width: 768px) {
  .intro-container {
    grid-template-columns: 5fr 6fr; /* Give a bit more space to highlights */
    gap: 5rem;
  }
}

.section-title {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  color: var(--c-cream);
  margin-bottom: 1.5rem;
  text-transform: uppercase;
  text-align: left;
}

.intro-text p {
  font-family: var(--font-body);
  font-size: clamp(1rem, 2.5vw, 1.125rem);
  line-height: 1.8;
  max-width: 60ch;
  color: var(--c-cream-soft);
}

.intro-highlights ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.highlight-item {
  display: flex;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 1rem;
  transition: all 0.3s ease-in-out;
}

.highlight-item:hover {
  transform: translateX(15px);
  background-color: rgba(255, 255, 255, 0.1);
  border-color: var(--c-cream);
}

.highlight-number {
  font-family: var(--font-display);
  font-size: 1.5rem;
  color: var(--c-blue);
  background-color: var(--c-cream);
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
  margin-right: 1.5rem;
  line-height: 1;
}

.highlight-text {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 4vw, 2rem);
  line-height: 1.2;
  color: var(--c-cream);
  margin: 0;
}

/* Mobile adjustments */
@media (max-width: 767px) {
  .section-title {
    text-align: center;
  }
  .intro-text p {
    text-align: center;
    margin-left: auto;
    margin-right: auto;
  }
}
</style>
