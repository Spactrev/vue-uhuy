<script setup lang="ts">
// Footer component with name and tagline.
</script>

<template>
  <footer class="app-footer">
    <div class="name">Fikri</div>
    <div class="tagline">Creative &amp; Innovative</div>
  </footer>
</template>

<style scoped>
.app-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: var(--pad-y) var(--pad-x);
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 10;
  font-family: var(--font-body);
  font-weight: 700;
  font-size: var(--fs-small);
  text-transform: uppercase;
  color: var(--c-cream);
}

/* In paper theme, the footer needs to be dark */
.theme-paper .app-footer {
    color: var(--c-ink);
}
</style>
