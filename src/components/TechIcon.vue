<script setup lang="ts">
import { computed } from 'vue'
import DrawnIcon, { type DrawnIconName } from '@/components/DrawnIcon.vue'
import { getTechIcon } from '@/lib/tech-icons'

/**
 * Logos de tecnologia vêm do simple-icons (marcas reais, não ícones
 * genéricos). Quando a marca não existe no pacote, cai num glifo
 * desenhado à mão em vez de um ícone de biblioteca.
 */
const props = withDefaults(
  defineProps<{
    name: string
    size?: number
  }>(),
  { size: 16 }
)

const FALLBACKS: Record<string, DrawnIconName> = {
  aws: 'cloud',
  s3: 'cloud',
}

const icon = computed(() => getTechIcon(props.name))
const fallback = computed<DrawnIconName>(() => FALLBACKS[props.name.toLowerCase()] ?? 'brackets')
</script>

<template>
  <svg
    v-if="icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    class="shrink-0"
  >
    <path :d="icon.path" />
  </svg>
  <DrawnIcon v-else :name="fallback" :size="size" :animate="false" :width="1.9" />
</template>
