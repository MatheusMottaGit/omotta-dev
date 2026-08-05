<script setup lang="ts">
import { computed } from 'vue'
import { Code2 } from 'lucide-vue-next'
import { getTechIcon } from '@/lib/tech-icons'

const props = withDefaults(
  defineProps<{
    name: string
    size?: number
  }>(),
  { size: 14 }
)

const icon = computed(() => getTechIcon(props.name))
</script>

<template>
  <svg
    v-if="icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    :fill="`#${icon.hex}`"
    aria-hidden="true"
    class="shrink-0"
  >
    <path :d="icon.path" />
  </svg>
  <Code2 v-else :size="size" class="shrink-0" style="color: var(--brand-teal)" aria-hidden="true" />
</template>
