<script setup lang="ts">
definePageMeta({ layout: 'default', middleware: 'auth' })
const { user } = useSession()
const { data, pending } = await useFetch('/api/requests', { query: { limit: 100 } })
const rows = computed(() => data.value?.data || [])
const count = (s: string) => rows.value.filter(r => r.status === s).length
const stats = computed(() => ({ total: data.value?.total || 0, new: count('new'), prog: count('in_progress'), ok: count('approved'), no: count('rejected') }))
const bars = computed(() => [
  { label: 'Новые', n: stats.value.new, color: 'bg-blue-500' },
  { label: 'На рассмотрении', n: stats.value.prog, color: 'bg-yellow-500' },
  { label: 'Одобрены', n: stats.value.ok, color: 'bg-green-500' },
  { label: 'Отклонены', n: stats.value.no, color: 'bg-red-500' },
])
const prio = computed(() => [
  { label: 'Высокий', n: rows.value.filter(r => r.priority === 'high').length, color: 'bg-red-400' },
  { label: 'Средний', n: rows.value.filter(r => r.priority === 'medium').length, color: 'bg-yellow-400' },
  { label: 'Низкий', n: rows.value.filter(r => r.priority === 'low').length, color: 'bg-slate-300' },
])
const cats = computed(() => {
  const m: Record<string, { icon: string; n: number }> = {}
  rows.value.forEach(r => { m[r.category.name] = m[r.category.name] || { icon: r.category.icon, n: 0 }; m[r.category.name].n++ })
  return Object.entries(m)
})
const recent = computed(() => rows.value.slice(0, 5))
const maxBar = computed(() => Math.max(1, ...bars.value.map(b => b.n)))
</script>
<template>
  <div>
    <h1 class="text-3xl font-bold text-slate-800 mb-2">Дашборд</h1>
    <p class="text-slate-500 mb-8">{{ user?.role === 'client' ? 'Сводка по вашим заявкам' : 'Сводка по всем заявкам системы' }}</p>
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div class="bg-white p-5 rounded-xl shadow-sm border-l-4 border-blue-500"><div class="text-slate-500 text-sm mb-1">Всего</div><div class="text-3xl font-bold">{{ stats.total }}</div></div>
      <div class="bg-white p-5 rounded-xl shadow-sm border-l-4 border-yellow-500"><div class="text-slate-500 text-sm mb-1">В работе</div><div class="text-3xl font-bold">{{ stats.prog + stats.new }}</div></div>
      <div class="bg-white p-5 rounded-xl shadow-sm border-l-4 border-green-500"><div class="text-slate-500 text-sm mb-1">Одобрено</div><div class="text-3xl font-bold">{{ stats.ok }}</div></div>
      <div class="bg-white p-5 rounded-xl shadow-sm border-l-4 border-red-500"><div class="text-slate-500 text-sm mb-1">Отклонено</div><div class="text-3xl font-bold">{{ stats.no }}</div></div>
    </div>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div class="bg-white p-6 rounded-xl shadow-sm">
        <h2 class="font-bold text-slate-800 mb-4">Распределение по статусам</h2>
        <div class="space-y-3">
          <div v-for="b in bars" :key="b.label">
            <div class="flex justify-between text-sm mb-1"><span class="text-slate-600">{{ b.label }}</span><b>{{ b.n }}</b></div>
            <div class="h-2 bg-slate-100 rounded-full"><div :class="['h-2 rounded-full transition-all', b.color]" :style="{ width: (b.n / maxBar * 100) + '%' }"></div></div>
          </div>
        </div>
        <h2 class="font-bold text-slate-800 mt-6 mb-3">Приоритеты</h2>
        <div class="flex gap-3">
          <div v-for="p in prio" :key="p.label" class="flex-1 bg-slate-50 rounded-lg p-3 text-center"><div :class="['w-3 h-3 rounded-full mx-auto mb-2', p.color]"></div><div class="text-xl font-bold">{{ p.n }}</div><div class="text-xs text-slate-500">{{ p.label }}</div></div>
        </div>
      </div>
      <div class="bg-white p-6 rounded-xl shadow-sm">
        <h2 class="font-bold text-slate-800 mb-4">Последние заявки</h2>
        <div class="space-y-3">
          <NuxtLink v-for="r in recent" :key="r.id" :to="'/requests/' + r.id" class="flex justify-between items-center p-3 rounded-lg hover:bg-slate-50 border border-slate-100">
            <div><p class="font-semibold text-slate-700">{{ r.circleName }}</p><p class="text-xs text-slate-400">{{ r.childName }} · {{ String(r.createdAt).slice(0, 10) }}</p></div>
            <StatusBadge :status="r.status" />
          </NuxtLink>
        </div>
        <h2 class="font-bold text-slate-800 mt-6 mb-3">По категориям</h2>
        <div class="flex flex-wrap gap-2">
          <span v-for="[name, c] in cats" :key="name" class="bg-slate-100 px-3 py-2 rounded-lg text-sm">{{ c.icon }} {{ name }}: <b>{{ c.n }}</b></span>
        </div>
      </div>
    </div>
  </div>
</template>
