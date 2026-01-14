import { ref, onMounted, onUnmounted } from 'vue';

/**
 * A composable that detects when an element becomes visible in the viewport.
 * It uses the IntersectionObserver API to efficiently track visibility.
 *
 * @param elementRef A Vue ref pointing to the HTML element to observe.
 * @param options IntersectionObserver options (threshold, rootMargin, etc.).
 */
export function useAppear(elementRef: any, options = { threshold: 0.2 }) {
  const isVisible = ref(false);

  let observer: IntersectionObserver | null = null;

  onMounted(() => {
    if (elementRef.value) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            isVisible.value = true;
            // Once visible, we can stop observing to save resources
            observer?.disconnect();
          }
        });
      }, options);

      observer.observe(elementRef.value);
    }
  });

  onUnmounted(() => {
    if (observer) {
      observer.disconnect();
    }
  });

  return {
    isVisible,
  };
}
