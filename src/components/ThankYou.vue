<script setup lang="ts">
import { ref } from 'vue';
import { useAppear } from '../composables/useAppear';

// The final "Thank You" section component.
const thankYouContainerRef = ref(null);
const { isVisible } = useAppear(thankYouContainerRef, { threshold: 0.2 });
</script>

<template>
  <div class="thank-you-container" ref="thankYouContainerRef">
    <h1
      class="main-headline will-appear"
      :class="{ 'is-visible': isVisible }"
    >
      Thank You
    </h1>
    <p
      class="closing-line will-appear"
      :class="{ 'is-visible': isVisible }"
      :style="{ '--delay': '0.2s' }"
    >
      Let's create something great together.
    </p>
  </div>
</template>

<style scoped>
.thank-you-container {
  text-align: center;
  color: var(--c-cream);
}

.main-headline {
  font-family: var(--font-display);
  font-size: clamp(80px, 15vw, 220px); /* Large, impactful text */
  color: var(--c-cream);
  line-height: 1;
  margin: 0;
}

.closing-line {
  font-family: var(--font-body);
  font-size: var(--fs-small);
  font-weight: 700;
  text-transform: uppercase;
  color: var(--c-cream-soft);
  margin-top: 1.5em;
  letter-spacing: 0.2em;
}
</style>
