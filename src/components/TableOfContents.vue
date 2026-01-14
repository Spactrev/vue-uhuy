<script setup lang="ts">
import { sections } from '../data/sections';

const tocSections = sections.filter(s => s.id !== 'cover' && s.id !== 'toc');

function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
</script>

<template>
  <div class="toc-container">
    <h2 class="toc-title">Table of Contents</h2>
    <ol class="toc-list">
      <li v-for="(section, index) in tocSections" :key="section.id">
        <a @click.prevent="scrollToSection(section.id)">
          <span class="toc-number">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="toc-text">{{ section.title }}</span>
        </a>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.toc-container {
  width: 100%;
  max-width: 800px;
  padding: 2rem;
}

.toc-title {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  text-align: center;
  margin-bottom: 2rem;
  color: var(--c-ink);
}

.toc-list {
  list-style: none;
  counter-reset: toc-counter;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.toc-list li {
  counter-increment: toc-counter;
}

.toc-list a {
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  background-color: transparent;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 8px;
  text-decoration: none;
  color: var(--c-ink);
  transition: background-color 0.3s, border-color 0.3s;
  cursor: pointer;
}

.toc-list a:hover {
  background-color: rgba(0,0,0,0.05);
  border-color: rgba(0,0,0,0.2);
}

.toc-number {
  font-family: var(--font-display);
  font-size: 1.5rem;
  color: var(--c-blue);
  margin-right: 1.5rem;
}

.toc-text {
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 1rem;
}
</style>
