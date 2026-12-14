<script setup lang="ts">
/** Sublinhado a mão livre: dois passes, o de baixo mais fino e apagado. */
import { computed, ref } from 'vue'
import { roughLine } from '@/lib/rough'
import { useElementSize } from '@/composables/useElementSize'

const props = withDefaults(
  defineProps<{
    color?: string
    width?: number
    double?: boolean
    seed?: number
  }>(),
  { color: 'var(--orange)', width: 3, double: true, seed: 5 }
)

const svg = ref<SVGSVGElement | null>(null)
const { width: boxW, height: boxH } = useElementSize(svg)

const main = computed(() => roughLine(boxW.value, boxH.value * 0.42, props.seed, boxH.value * 0.1, 4))
const second = computed(() =>
  roughLine(boxW.value * 0.94, boxH.value * 0.78, props.seed + 31, boxH.value * 0.08, 3)
)
</script>

<template>
  <svg
    ref="svg"
    class="sketch-underline"
    :viewBox="`0 0 ${boxW} ${boxH}`"
    aria-hidden="true"
    focusable="false"
    :style="{ color }"
  >
    <g v-if="boxW > 0" filter="url(#sk-rough-soft)">
      <path class="sketch-stroke" pathLength="1" :stroke-width="width" :d="main" />
      <path
        v-if="double"
        class="sketch-stroke sketch-stroke--second"
        pathLength="1"
        :stroke-width="width * 0.5"
        opacity="0.5"
        :d="second"
      />
    </g>
  </svg>
</template>

<style scoped>
.sketch-underline {
  display: block;
  width: 100%;
  height: 0.42em;
  overflow: visible;
  pointer-events: none;
}
</style>
