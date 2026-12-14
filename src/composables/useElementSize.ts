import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/**
 * Largura e altura reais de um elemento, acompanhadas por ResizeObserver.
 * Os componentes de traço usam isso para desenhar em pixels, no tamanho que
 * o elemento tem de fato, em vez de esticar um viewBox fixo.
 */
export function useElementSize(el: Ref<SVGSVGElement | HTMLElement | null>) {
  const width = ref(0)
  const height = ref(0)
  let observer: ResizeObserver | null = null

  const measure = () => {
    const node = el.value
    if (!node) return
    const rect = node.getBoundingClientRect()
    width.value = Math.round(rect.width)
    height.value = Math.round(rect.height)
  }

  onMounted(() => {
    measure()
    if (typeof ResizeObserver === 'undefined') return
    observer = new ResizeObserver(measure)
    if (el.value) observer.observe(el.value)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    observer = null
  })

  return { width, height }
}
