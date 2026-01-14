<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ msg: string }>()

const count = ref(0)
</script>

<template>
  <div>
    <h1>{{ msg }}</h1>

    <p style="margin-top: 12px;">
      haha uhuy
    </p>
  </div>
</template>


<style scoped>
.read-the-docs {
  color: #888;
}
</style>
