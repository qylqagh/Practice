<script setup lang="ts">
import type { Priority } from '../../shared/types'
const props = defineProps<{ priority: Priority }>()
const map: Record<Priority, { label: string; cls: string }> = {
  high: { label: 'Высокий', cls: 'bg-red-100 text-red-700' },
  medium: { label: 'Средний', cls: 'bg-yellow-100 text-yellow-700' },
  low: { label: 'Низкий', cls: 'bg-slate-100 text-slate-600' },
}
</script>
<template>
  <span :class="['px-2 py-1 rounded-full text-xs font-semibold', map[props.priority].cls]">{{ map[props.priority].label }}</span>
</template>
