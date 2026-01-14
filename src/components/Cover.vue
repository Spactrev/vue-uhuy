<script setup lang="ts">
import { ref } from 'vue';
import { useAppear } from '../composables/useAppear';

// The Cover section component, the first slide of the portfolio.
const coverContainerRef = ref(null);
const { isVisible } = useAppear(coverContainerRef);
</script>

<template>
  <div class="cover-content" ref="coverContainerRef">
    <h1
      class="main-headline will-appear"
      :class="{ 'is-visible': isVisible }"
    >
      FIKRI
    </h1>
    <h2
      class="sub-headline will-appear"
      :class="{ 'is-visible': isVisible }"
      :style="{ '--delay': '0.2s' }"
    >
      Web Developer &amp; NLP Researcher
    </h2>
  </div>
</template>

<style scoped>
.cover-content {
  text-align: center;
}

.main-headline {
  font-family: var(--font-display);
  font-size: clamp(80px, 15vw, 250px); /* Even more dramatic font size for cover */
  color: var(--c-cream);
  line-height: 0.9;
  margin: 0;
}

.sub-headline {
  font-family: var(--font-body);
  font-size: var(--fs-small);
  font-weight: 700;
  text-transform: uppercase;
  color: var(--c-cream);
  margin-top: 1em;
  letter-spacing: 0.2em;
}
</style>
