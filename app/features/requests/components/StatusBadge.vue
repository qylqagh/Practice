<script setup lang="ts">
import type { Status } from '@@/shared/types'
const props = defineProps<{ status: Status }>()
const map: Record<Status, { label: string; cls: string }> = {
  new: { label: 'Новая', cls: 'bg-blue-100 text-blue-700' },
  in_progress: { label: 'На рассмотрении', cls: 'bg-yellow-100 text-yellow-700' },
  escalated: { label: 'Эскалирована', cls: 'bg-orange-100 text-orange-700' },
  approved: { label: 'Одобрена', cls: 'bg-green-100 text-green-700' },
  rejected: { label: 'Отклонена', cls: 'bg-red-100 text-red-700' },
}
</script>
<template>
  <span data-testid="status-badge" :class="['px-2 py-1 rounded-full text-xs font-semibold', map[props.status].cls]">{{ map[props.status].label }}</span>
</template>
