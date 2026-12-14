<script setup lang="ts">
/**
 * Conjunto de ícones próprio, traçado à mão em coordenadas levemente
 * irregulares — nada de biblioteca genérica. Todo glifo é só stroke, então
 * herda a cor do texto e pode se desenhar junto com o resto da página.
 *
 * Para animar, basta estar dentro de um elemento `.sketch-draw`.
 */
import { computed } from 'vue'

export type DrawnIconName =
  | 'arrow'
  | 'spark'
  | 'link'
  | 'mail'
  | 'cloud'
  | 'brackets'
  | 'asterisk'
  | 'check'

const PATHS: Record<DrawnIconName, string[]> = {
  // Flecha diagonal, com a ponta fechada em dois traços
  arrow: [
    'M 5.4 18.8 C 9 15, 14 10.2, 18.4 5.6',
    'M 11.2 5.2 C 14 5, 16.8 5.1, 18.8 5.2 C 18.9 7.3, 18.8 10, 18.6 12.6',
  ],
  // Zigue-zague em subida: o sinal de resultado
  spark: [
    'M 3.2 16.4 C 5.4 15.8, 7 13.2, 9.2 12.6 C 11 12.1, 12.4 14.4, 14.2 13.8 C 16.6 13, 18.4 8.6, 20.6 6.4',
    'M 14.6 5.8 C 16.8 5.8, 19 6, 20.8 6.2 C 20.9 8, 20.8 10.2, 20.6 12',
  ],
  // Flecha saindo da moldura: link externo
  link: [
    'M 12.6 4.4 C 9.8 4.2, 6.4 4.3, 4.6 4.6 C 4.2 8, 4.1 15.4, 4.5 19.2 C 8.2 19.7, 15.6 19.6, 19.2 19.3 C 19.6 17.4, 19.6 14, 19.4 11.4',
    'M 13.8 10.4 C 16 8.2, 18.2 6, 20.2 4',
    'M 14.8 3.8 C 16.8 3.8, 19 3.9, 20.4 4 C 20.5 5.4, 20.5 7.6, 20.4 9.4',
  ],
  mail: [
    'M 2.8 6.2 C 8 5.6, 16.4 5.7, 21.3 6.3 C 21.7 10, 21.6 14.6, 21.2 18 C 15.8 18.6, 7.6 18.5, 2.9 17.9 C 2.5 14.4, 2.4 9.8, 2.8 6.2',
    'M 3.4 7 C 7 10.2, 10.4 12.8, 12.1 12.9 C 13.8 13, 17.4 10.2, 20.8 7.1',
  ],
  cloud: [
    'M 6.6 17.4 C 4 17.3, 2.4 15.4, 2.9 13.2 C 3.3 11.3, 5.2 10.4, 6.8 10.8 C 6.6 7.6, 9.4 5.4, 12.4 6 C 14.8 6.5, 16.2 8.4, 16.3 10.6 C 19 10.1, 21.4 11.8, 21.2 14.2 C 21 16.4, 19 17.6, 16.6 17.4 C 13.4 17.6, 9.6 17.5, 6.6 17.4',
  ],
  brackets: [
    'M 9.2 5.4 C 6.4 7.8, 4.2 10.2, 3.2 12.1 C 4.4 14, 6.6 16.4, 9.4 18.8',
    'M 14.8 5.2 C 17.6 7.6, 19.8 10.2, 20.8 12 C 19.8 14, 17.6 16.4, 14.6 18.6',
  ],
  // Asterisco à mão: o marcador de cada seção
  asterisk: [
    'M 12 3.6 C 12.2 8, 12.1 15.8, 11.9 20.2',
    'M 3.8 12 C 8.2 11.8, 15.8 11.9, 20.2 12.1',
    'M 6.2 6 C 9.2 9.2, 14.8 14.6, 17.9 17.8',
    'M 17.8 6.2 C 14.6 9.4, 9.2 14.8, 6.1 17.9',
  ],
  check: ['M 4.2 12.8 C 6.4 14.6, 8.2 17.2, 9.8 18.4 C 12.6 14, 16.4 8.4, 20 4.4'],
}

const props = withDefaults(
  defineProps<{
    name: DrawnIconName
    size?: number
    /** Espessura do traço. */
    width?: number
    /** Deixe `false` para o ícone nunca animar, mesmo dentro de `.sketch-draw`. */
    animate?: boolean
    /** Filtro de rabisco: desligue em tamanhos muito pequenos. */
    rough?: boolean
  }>(),
  { size: 18, width: 1.8, animate: true, rough: false }
)

const paths = computed(() => PATHS[props.name] ?? PATHS.brackets)
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    class="drawn-icon shrink-0"
    :class="{ 'sketch-static': !animate }"
  >
    <g :filter="rough ? 'url(#sk-rough-soft)' : undefined">
      <path
        v-for="(d, i) in paths"
        :key="i"
        class="sketch-stroke"
        pathLength="1"
        :stroke-width="width"
        :d="d"
      />
    </g>
  </svg>
</template>

<style scoped>
.drawn-icon {
  overflow: visible;
}
</style>
