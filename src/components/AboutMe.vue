<script setup lang="ts">
import { ref } from 'vue';
import { useAppear } from '../composables/useAppear';

// The About Me section component.
const photoPath = '/assets/photo-fikri.png';

// Refs for animation
const aboutContainerRef = ref(null);
const { isVisible } = useAppear(aboutContainerRef);

</script>

<template>
  <div class="about-container" ref="aboutContainerRef">
    <div
      class="photo-column will-appear"
      :class="{ 'is-visible': isVisible }"
    >
      <div class="photo-wrapper">
        <img :src="photoPath" alt="A photo of Fikri Ahmad Syammada" />
      </div>
    </div>
    <div
      class="text-column will-appear"
      :class="{ 'is-visible': isVisible }"
      :style="{ '--delay': '0.2s' }"
    >
      <h2 class="section-title">About Me</h2>
      <p>
        Di luar aktivitas akademik dan proyek, saya menikmati proses belajar yang bertahap tapi konsisten—mulai dari mengulik hal kecil sampai akhirnya paham “gambar besarnya”. Saya suka mengeksplorasi teknologi, membaca topik seputar keamanan sistem dan data, serta mencoba merapikan workflow biar pekerjaan terasa lebih ringan dan terstruktur. Di waktu senggang, saya juga suka mendengarkan musik sambil ngoding atau sekadar journaling ide supaya tetap fokus dan tenang.
      </p>
      <p>
        Yang memotivasi saya adalah rasa ingin tahu dan kepuasan saat sesuatu yang awalnya rumit bisa saya sederhanakan jadi solusi yang bisa dipakai orang lain. Saya percaya hasil besar datang dari kebiasaan kecil yang dilakukan terus-menerus: disiplin, mau belajar dari kesalahan, dan tetap rendah hati. Tujuan saya sederhana: terus berkembang, membuat karya yang bermanfaat, dan menjaga keseimbangan antara produktivitas dan kualitas hidup.
      </p>
    </div>
  </div>
</template>

<style scoped>
.about-container {
  display: grid;
  grid-template-columns: 1fr;
  align-items: center;
  gap: 2rem;
  width: 100%;
  max-width: 1200px;
  color: var(--c-ink);
}

@media (min-width: 1024px) {
  .about-container {
    grid-template-columns: 4fr 5fr; /* Column for photo and text */
    gap: 5rem;
  }
}

.photo-column {
  display: flex;
  justify-content: center;
  align-items: center;
}

.photo-wrapper {
  position: relative;
  transform: rotate(-3deg); /* Slight rotation for a playful effect */
  /* Sticker effect using drop-shadow */
  filter: drop-shadow(3px 3px 0px rgba(0,0,0,0.15)) 
          drop-shadow(-30px 20px 25px rgba(0,0,0,0.25));
  transition: transform 0.3s ease-out, opacity 0.8s, transform 1s;
}

.photo-wrapper:hover {
  transform: rotate(0deg) scale(1.02);
}

.photo-wrapper img {
  max-width: 100%;
  width: 380px;
  height: auto;
  border-radius: 16px;
  /* White border cutout effect */
  outline: 8px solid var(--c-paper);
  outline-offset: -8px;
  background-color: var(--c-blue-light);
}

.text-column {
  text-align: left;
}

.section-title {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  color: var(--c-ink);
  margin-bottom: 1.5rem;
}

.text-column p {
  font-family: var(--font-body);
  font-size: 1.1rem;
  line-height: 1.9;
  margin-bottom: 1.5em;
  max-width: 65ch;
}

@media (max-width: 1023px) {
  .photo-wrapper {
    transform: rotate(0deg);
    filter: drop-shadow(3px 3px 0px rgba(0,0,0,0.1)) 
            drop-shadow(-15px 10px 20px rgba(0,0,0,0.2));
  }
  .photo-wrapper img {
    width: 280px;
  }
  .section-title, .text-column {
    text-align: center;
  }
  .text-column p {
    margin-left: auto;
    margin-right: auto;
  }
}

</style>
