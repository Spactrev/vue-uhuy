<script setup lang="ts">
import { ref } from 'vue';
import { useAppear } from '../composables/useAppear';

// The Contact section component.
const email = 'fikri.symd@gmail.com';
const linkedinUrl = 'https://id.linkedin.com/in/fikri-ahmad-syammada-1920b7252';
const githubUrl = 'https://github.com/projectfikri99';

const contactContainerRef = ref(null);
const { isVisible } = useAppear(contactContainerRef, { threshold: 0.1 });

</script>

<template>
  <div class="contact-container" ref="contactContainerRef">
    <h2
      class="section-title will-appear"
      :class="{ 'is-visible': isVisible }"
      :style="{ '--delay': '0.1s' }"
    >
      Let's Work Together
    </h2>
    <p
      class="prompt will-appear"
      :class="{ 'is-visible': isVisible }"
      :style="{ '--delay': '0.2s' }"
    >
      Have a project in mind or just want to say hello? Drop me a line.
    </p>

    <a
      :href="`mailto:${email}`"
      class="email-link will-appear"
      :class="{ 'is-visible': isVisible }"
      :style="{ '--delay': '0.3s' }"
    >
      {{ email }}
    </a>

    <div
      class="social-links will-appear"
      :class="{ 'is-visible': isVisible }"
      :style="{ '--delay': '0.4s' }"
    >
      <a :href="linkedinUrl" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
      </a>
      <a :href="githubUrl" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
      </a>
    </div>
  </div>
</template>

<style scoped>
.contact-container {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.section-title {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  margin-bottom: 1rem;
}

.prompt {
  font-family: var(--font-body);
  font-size: 1.25rem;
  line-height: 1.7;
  max-width: 40ch;
  margin-bottom: 3rem;
}

.email-link {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 5vw, 2.5rem);
  text-decoration: none;
  position: relative;
  padding-bottom: 0.5rem;
  margin-bottom: 3rem;
  transition: color 0.3s;
}

.email-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: var(--c-blue-light);
  transform: scaleX(0.2);
  transition: transform 0.4s cubic-bezier(0.19, 1, 0.22, 1);
}

@media (hover: hover) {
  .email-link:hover::after {
    transform: scaleX(1);
  }
}

.social-links {
  display: flex;
  gap: 2rem;
}

.social-links a {
  transition: color 0.3s, transform 0.3s;
}

@media (hover: hover) {
  .social-links a:hover {
    color: var(--c-blue-light);
    transform: translateY(-4px);
  }
}

/* Default colors for dark theme */
.contact-container, .section-title, .prompt, .email-link, .social-links a {
  color: var(--c-cream);
}
.prompt { color: var(--c-cream-soft); }

/* In paper theme, the contact section needs to be dark */
.theme-paper .contact-container,
.theme-paper .section-title,
.theme-paper .prompt,
.theme-paper .email-link,
.theme-paper .social-links a {
    color: var(--c-ink);
}

.theme-paper .email-link::after {
    background-color: var(--c-blue);
}

.theme-paper .social-links a:hover {
    color: var(--c-blue);
}
</style>
