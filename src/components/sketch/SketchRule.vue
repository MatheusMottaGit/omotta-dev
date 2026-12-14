<script setup lang="ts">
/** Régua torta que fecha o cabeçalho de cada seção. */
import { computed, ref } from 'vue'
import { roughLine } from '@/lib/rough'
import { useElementSize } from '@/composables/useElementSize'

const props = withDefaults(
  defineProps<{
    color?: string
    width?: number
    seed?: number
  }>(),
  { color: 'var(--border-strong)', width: 2, seed: 17 }
)

const svg = ref<SVGSVGElement | null>(null)
const { width: boxW, height: boxH } = useElementSize(svg)

const main = computed(() => roughLine(boxW.value, boxH.value / 2, props.seed, 2.2, 5))
</script>

<template>
  <svg
    ref="svg"
    class="sketch-rule"
    :viewBox="`0 0 ${boxW} ${boxH}`"
    aria-hidden="true"
    focusable="false"
    :style="{ color }"
  >
    <g v-if="boxW > 0" filter="url(#sk-rough-soft)">
      <path class="sketch-stroke" pathLength="1" :stroke-width="width" :d="main" />
    </g>
  </svg>
</template>

<style scoped>
.sketch-rule {
  flex: 1;
  min-width: 0;
  height: 10px;
  overflow: visible;
  pointer-events: none;
}
</style>
