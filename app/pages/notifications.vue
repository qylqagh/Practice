<script setup lang="ts">
definePageMeta({ layout: 'default', middleware: 'auth' })
const { data: events, pending } = useNotifications()
</script>
<template>
  <div class="max-w-3xl">
    <h1 class="text-3xl font-bold text-slate-800 mb-8">Уведомления</h1>
    <div v-if="pending" class="animate-pulse space-y-3"><div v-for="n in 5" :key="n" class="h-16 bg-slate-200 rounded-xl"></div></div>
    <div v-else-if="!events?.length" class="bg-white rounded-xl p-10 text-center text-slate-400">Пока нет событий</div>
    <div v-else class="space-y-3">
      <NuxtLink v-for="e in events" :key="e.id" :to="'/requests/' + e.requestId" class="block bg-white p-4 rounded-xl border border-slate-200 hover:border-blue-400 transition">
        <div class="flex justify-between gap-4"><span class="font-semibold text-slate-700">{{ { status: '🔄', comment: '💬', assign: '🧑🏫', create: '🆕', escalation: '⚠️', sla: '⏰' }[e.type] || '🔔' }} {{ e.text }}</span><span class="text-xs text-slate-400 whitespace-nowrap">{{ e.createdAt.slice(0, 10) }}</span></div>
      </NuxtLink>
    </div>
  </div>
</template>
