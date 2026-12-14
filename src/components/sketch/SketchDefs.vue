<!--
  Filtros compartilhados do sistema de traço. Monte uma única vez, no topo
  do App: feTurbulence + feDisplacementMap empurram cada stroke alguns
  pixels fora do lugar, que é o que faz a linha parecer feita à mão em vez
  de desenhada por um `border: 2px solid`.
-->
<template>
  <svg class="sketch-defs" aria-hidden="true" focusable="false">
    <defs>
      <filter id="sk-rough" x="-12%" y="-12%" width="124%" height="124%">
        <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="7" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
      </filter>

      <filter id="sk-rough-soft" x="-12%" y="-12%" width="124%" height="124%">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="1" seed="21" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  </svg>
</template>

<style scoped>
.sketch-defs {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}
</style>
