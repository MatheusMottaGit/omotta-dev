import { onMounted, onBeforeUnmount } from 'vue'

export function useScrollReveal(selector = '.reveal-scroll') {
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    const elements = document.querySelectorAll<HTMLElement>(selector)

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer?.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )

    elements.forEach((el) => observer?.observe(el))
  })

  onBeforeUnmount(() => observer?.disconnect())
}
