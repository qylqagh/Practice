<script setup lang="ts">
import type { AnalyticsDTO } from '@@/shared/types/analytics'
definePageMeta({ layout: 'default', middleware: 'auth' })
const { data: a, pending } = await useFetch<AnalyticsDTO>('/api/admin/analytics')
const maxStatus = computed(() => Math.max(1, ...(a.value?.byStatus ?? []).map(x => x.count)))
const maxLoad = computed(() => Math.max(1, ...(a.value?.workload ?? []).map(x => x.count)))
</script>
<template>
  <div class="max-w-4xl">
    <h1 class="text-3xl font-bold text-slate-800 mb-8">Аналитика</h1>
    <div v-if="pending" class="animate-pulse h-40 bg-slate-200 rounded-xl"></div>
    <div v-else-if="a" class="space-y-6">
      <div class="grid grid-cols-3 gap-4">
        <div class="bg-white p-5 rounded-xl border border-slate-200 text-center"><div class="text-3xl font-bold text-green-600">{{ a.sla.met }}</div><div class="text-xs text-slate-500">SLA соблюдён</div></div>
        <div class="bg-white p-5 rounded-xl border border-slate-200 text-center"><div class="text-3xl font-bold text-red-600">{{ a.sla.breached }}</div><div class="text-xs text-slate-500">SLA нарушен</div></div>
        <div class="bg-white p-5 rounded-xl border border-slate-200 text-center"><div class="text-3xl font-bold text-orange-600">{{ a.sla.openOverdue }}</div><div class="text-xs text-slate-500">просрочено открытых</div></div>
      </div>
      <div class="bg-white p-6 rounded-xl border border-slate-200">
        <h2 class="font-bold text-slate-800 mb-4">По статусам</h2>
        <div v-for="x in a.byStatus" :key="x.status" class="mb-3">
          <div class="flex justify-between text-sm mb-1"><span class="text-slate-600">{{ x.name }}</span><span class="font-semibold">{{ x.count }}</span></div>
          <div class="h-2 bg-slate-100 rounded-full"><div class="h-2 bg-blue-600 rounded-full" :style="{ width: (x.count / maxStatus * 100) + '%' }"></div></div>
        </div>
      </div>
      <div class="bg-white p-6 rounded-xl border border-slate-200">
        <h2 class="font-bold text-slate-800 mb-4">Загрузка исполнителей (открытые заявки)</h2>
        <div v-for="x in a.workload" :key="x.assigneeId || 'none'" class="mb-3">
          <div class="flex justify-between text-sm mb-1"><span class="text-slate-600">{{ x.name }}</span><span class="font-semibold">{{ x.count }}</span></div>
          <div class="h-2 bg-slate-100 rounded-full"><div class="h-2 bg-violet-600 rounded-full" :style="{ width: (x.count / maxLoad * 100) + '%' }"></div></div>
        </div>
      </div>
    </div>
  </div>
</template>
