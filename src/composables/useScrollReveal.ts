import { onBeforeUnmount, onMounted } from 'vue'

/**
 * Dispara as duas animações de entrada com um único IntersectionObserver:
 *
 * - `.reveal-scroll` → recebe `is-visible` (fade + subida do bloco)
 * - `.sketch-draw`   → recebe `is-drawn` (o traço se desenha)
 *
 * Elementos que já estão na tela no mount são marcados na primeira
 * chamada do observer, então o herói desenha no carregamento sem
 * precisar de um caminho separado.
 */
const TARGETS: Array<{ selector: string; className: string }> = [
  { selector: '.reveal-scroll', className: 'is-visible' },
  { selector: '.sketch-draw', className: 'is-drawn' },
]

export function useScrollReveal() {
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    const selector = TARGETS.map((t) => t.selector).join(', ')
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selector))

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => {
        TARGETS.forEach(({ selector: s, className }) => {
          if (el.matches(s)) el.classList.add(className)
        })
      })
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          TARGETS.forEach(({ selector: s, className }) => {
            if (el.matches(s)) el.classList.add(className)
          })
          observer?.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    elements.forEach((el) => observer?.observe(el))
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    observer = null
  })
}
