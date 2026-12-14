<script setup lang="ts">
/**
 * Moldura desenhada à mão que acompanha o tamanho do elemento pai.
 *
 * O caminho é gerado em pixels, no tamanho medido do elemento, para que o
 * tremido fique igual nos quatro lados e a animação de traço não se quebre
 * (ver src/lib/rough.ts).
 */
import { computed, ref } from 'vue'
import { roughRect } from '@/lib/rough'
import { useElementSize } from '@/composables/useElementSize'

const props = withDefaults(
  defineProps<{
    /** Cor do traço. O padrão herda do pai, então um `color` que transita
     *  no hover leva a moldura junto. */
    color?: string
    /** Espessura em px. */
    width?: number
    /** Segundo passe de lápis, com outra semente. */
    double?: boolean
    /** Aplica o filtro de rabisco. Desligue em elementos pequenos. */
    rough?: boolean
    /** `false` desenha a moldura já pronta, sem animação de traço. */
    draw?: boolean
    /** Quanto a mão treme, em px. */
    jitter?: number
    /** Troque para variar o traço entre molduras do mesmo tamanho. */
    seed?: number
  }>(),
  {
    color: 'currentColor',
    width: 2,
    double: true,
    rough: true,
    draw: true,
    jitter: 2.4,
    seed: 11,
  }
)

const svg = ref<SVGSVGElement | null>(null)
const { width: boxW, height: boxH } = useElementSize(svg)

const main = computed(() => roughRect(boxW.value, boxH.value, props.seed, props.jitter))
const second = computed(() => roughRect(boxW.value, boxH.value, props.seed + 97, props.jitter * 1.3))
</script>

<template>
  <svg
    ref="svg"
    class="sketch-frame"
    :viewBox="`0 0 ${boxW} ${boxH}`"
    aria-hidden="true"
    focusable="false"
    :style="{ color }"
  >
    <g v-if="boxW > 0" :filter="rough ? 'url(#sk-rough)' : undefined">
      <path
        class="sketch-stroke"
        :class="{ 'sketch-static': !draw }"
        pathLength="1"
        :stroke-width="width"
        :d="main"
      />
      <path
        v-if="double"
        class="sketch-stroke sketch-stroke--second"
        :class="{ 'sketch-static': !draw }"
        pathLength="1"
        :stroke-width="width * 0.55"
        opacity="0.45"
        :d="second"
      />
    </g>
  </svg>
</template>

<style scoped>
.sketch-frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
</style>
