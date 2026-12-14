<script setup lang="ts">
/**
 * Círculo de anotação — do tipo que se faz à caneta em volta de algo
 * importante, inclusive com o exagero de passar do ponto de partida.
 */
withDefaults(
  defineProps<{
    color?: string
    width?: number
  }>(),
  { color: 'var(--sand)', width: 2.5 }
)
</script>

<template>
  <svg
    class="sketch-circle"
    viewBox="0 0 120 120"
    aria-hidden="true"
    focusable="false"
    :style="{ color }"
  >
    <g filter="url(#sk-rough)">
      <path
        class="sketch-stroke"
        pathLength="1"
        :stroke-width="width"
        d="M 88 11 C 110 25, 118 57, 104 83 C 90 109, 52 119, 27 104 C 2 89, -2 53, 13 28 C 25 7, 60 -2, 87 7 C 99 11, 108 18, 113 27"
      />
    </g>
  </svg>
</template>

<style scoped>
.sketch-circle {
  position: absolute;
  inset: -9%;
  width: 118%;
  height: 118%;
  overflow: visible;
  pointer-events: none;
}
</style>
