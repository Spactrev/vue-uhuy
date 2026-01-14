<script setup lang="ts">
// Header component with portfolio title and next-slide navigation.

const emit = defineEmits(['navigateNext']);

defineProps({
  isLastSection: {
    type: Boolean,
    default: false,
  },
});

function onNextClick() {
  emit('navigateNext');
}

</script>

<template>
  <header class="app-header">
    <div class="label">Creative Portfolio</div>
    <button v-if="!isLastSection" @click="onNextClick" class="next-button">
      <span>Next</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </button>
  </header>
</template>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: var(--pad-y) var(--pad-x);
  display: flex;
  justify-content: space-between;
  align-items: center;
  pointer-events: none; /* Allow clicks to pass through the container */
  z-index: 10;
  color: var(--c-cream);
}

.label {
  font-family: var(--font-body);
  font-weight: 700;
  font-size: var(--fs-small);
  text-transform: uppercase;
}

.next-button {
  pointer-events: all; /* Make the button clickable */
  background-color: transparent;
  border: 1px solid var(--c-cream);
  color: var(--c-cream);
  font-family: var(--font-body);
  font-size: var(--fs-small);
  text-transform: uppercase;
  padding: 0.75em 1.5em;
  border-radius: var(--radius-pill);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5em;
  transition: background-color 0.3s, color 0.3s, opacity 0.3s, transform 0.3s;
  opacity: 1;
}

.next-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}

@media (hover: hover) {
  .next-button:hover {
    background-color: var(--c-cream);
    color: var(--c-blue);
  }
}

/* In paper theme, the header needs to be dark */
.theme-paper .app-header {
    color: var(--c-ink);
}
.theme-paper .next-button {
    border-color: var(--c-ink);
    color: var(--c-ink);
}
.theme-paper .next-button:hover {
    background-color: var(--c-ink);
    color: var(--c-paper);
}
</style>
