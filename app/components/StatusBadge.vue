<script setup lang="ts">
import type { RequestStatus } from '~/composables/useRequests'
defineProps<{ status: RequestStatus }>()
const config: Record<RequestStatus, { label: string, class: string }> = {
  new: { label: 'Новая', class: 'bg-blue-100 text-blue-800' },
  in_progress: { label: 'На рассмотрении', class: 'bg-yellow-100 text-yellow-800' },
  approved: { label: 'Одобрена', class: 'bg-green-100 text-green-800' },
  rejected: { label: 'Отклонена', class: 'bg-red-100 text-red-800' }
}
</script>
<template>
  <span :class="['px-3 py-1 rounded-full text-xs font-semibold', config[status].class]">{{ config[status].label }}</span>
</template>
