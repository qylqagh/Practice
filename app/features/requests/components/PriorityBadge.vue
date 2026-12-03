<script setup lang="ts">
import type { Priority } from '@@/shared/types'
const props = defineProps<{ priority: Priority }>()
const map: Record<string, { label: string; cls: string }> = {
  critical: { label: 'Critical', cls: 'bg-red-200 text-red-800' },
  high: { label: 'High', cls: 'bg-red-100 text-red-700' },
  medium: { label: 'Normal', cls: 'bg-yellow-100 text-yellow-700' },
  low: { label: 'Low', cls: 'bg-slate-100 text-slate-600' },
}
</script>
<template>
  <span :class="['px-2 py-1 rounded-full text-xs font-semibold', (map[props.priority] || map.medium).cls]">{{ (map[props.priority] || map.medium).label }}</span>
</template>
