<script setup lang="ts">
import type { RequestPriority } from '~/composables/useRequests'
defineProps<{ priority: RequestPriority }>()
const config: Record<RequestPriority, { label: string, class: string }> = {
  low: { label: 'Низкий', class: 'bg-gray-100 text-gray-600' },
  medium: { label: 'Средний', class: 'bg-orange-100 text-orange-800' },
  high: { label: 'Высокий', class: 'bg-red-100 text-red-800' }
}
</script>
<template>
  <span :class="['px-3 py-1 rounded-full text-xs font-semibold', config[priority].class]">{{ config[priority].label }}</span>
</template>
