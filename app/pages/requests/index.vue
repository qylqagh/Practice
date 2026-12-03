<script setup lang="ts">
import type { RequestDTO, Priority } from '../../../shared/types'
definePageMeta({ layout: 'default', middleware: 'auth' })
const route = useRoute(); const router = useRouter()
const { user } = useSession()
const preferencesStore = usePreferencesStore()
const canPriorityFor = (req: RequestDTO) => ['operator', 'admin'].includes(user.value?.role || '') || (user.value?.role === 'agent' && req.assignee?.id === user.value?.id)
const searchQuery = ref((route.query.search as string) || '')
const statusFilter = ref((route.query.status as string) || 'all')
const priorityFilter = ref((route.query.priority as string) || 'all')
const currentPage = ref(Number(route.query.page) || 1)
const debouncedSearch = ref(searchQuery.value)
let t: ReturnType<typeof setTimeout>
watch(searchQuery, (v) => { clearTimeout(t); t = setTimeout(() => { debouncedSearch.value = v; currentPage.value = 1; updateURL() }, 300) })
const updateURL = () => {
  const q: Record<string, string> = {}
  if (debouncedSearch.value) q.search = debouncedSearch.value
  if (statusFilter.value !== 'all') q.status = statusFilter.value
  if (priorityFilter.value !== 'all') q.priority = priorityFilter.value
  if (currentPage.value > 1) q.page = String(currentPage.value)
  router.replace({ query: q })
}
const query = computed(() => ({ search: debouncedSearch.value, status: statusFilter.value, priority: priorityFilter.value, page: currentPage.value, limit: preferencesStore.itemsPerPage }))
const { data, pending, error, refresh } = useRequestList(query)
const setFilter = (k: string, v: string) => { if (k === 'status') statusFilter.value = v; else priorityFilter.value = v; currentPage.value = 1; updateURL() }
const totalPages = computed(() => data.value ? Math.ceil(data.value.total / preferencesStore.itemsPerPage) : 1)
const changePriority = async (req: RequestDTO, p: Priority) => {
  req.priority = p
  try { await $fetch('/api/requests/' + req.id, { method: 'PATCH', body: { priority: p } }) }
  catch (e: any) { await refresh(); alert(e.data?.message || 'Ошибка') }
}
</script>
<template>
  <div>
    <div class="flex justify-between items-center mb-8 flex-wrap gap-4">
      <div><h1 class="text-3xl font-bold text-slate-800">Заявки на кружки</h1><p class="text-slate-500">Управление записями детей</p></div>
      <NuxtLink v-if="user?.role === 'client'" to="/requests/new" class="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700">+ Новая заявка</NuxtLink>
    </div>
    <div class="flex flex-col md:flex-row gap-4 mb-8 bg-white p-4 rounded-xl shadow-sm">
      <div class="flex-1"><label class="block text-sm font-semibold text-slate-600 mb-1">Поиск</label><input v-model="searchQuery" data-testid="search-input" class="w-full border border-slate-300 rounded-lg px-3 py-2" placeholder="Кружок или имя..."></div>
      <div><label class="block text-sm font-semibold text-slate-600 mb-1">Статус</label><select :value="statusFilter" @change="setFilter('status', ($event.target as HTMLSelectElement).value)" class="border border-slate-300 rounded-lg px-3 py-2"><option value="all">Все</option><option value="new">Новая</option><option value="in_progress">На рассмотрении</option><option value="escalated">Эскалирована</option><option value="approved">Одобрена</option><option value="rejected">Отклонена</option></select></div>
      <div><label class="block text-sm font-semibold text-slate-600 mb-1">Приоритет</label><select :value="priorityFilter" @change="setFilter('priority', ($event.target as HTMLSelectElement).value)" class="border border-slate-300 rounded-lg px-3 py-2"><option value="all">Любой</option><option value="critical">Critical</option><option value="high">High</option><option value="medium">Normal</option><option value="low">Low</option></select></div>
      <div><label class="block text-sm font-semibold text-slate-600 mb-1">Показывать по</label><select :value="preferencesStore.itemsPerPage" data-testid="per-page" @change="preferencesStore.setItemsPerPage(Number(($event.target as HTMLSelectElement).value))" class="border border-slate-300 rounded-lg px-3 py-2"><option :value="6">6</option><option :value="12">12</option></select></div>
    </div>
    <div v-if="error" class="bg-red-50 border border-red-200 rounded-xl p-6 text-center"><p class="text-red-600 font-semibold mb-4">{{ error.message }}</p><button @click="refresh()" data-testid="retry-button" class="bg-red-600 text-white px-6 py-2 rounded-lg">🔄 Повторить</button></div>
    <div v-else-if="pending" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"><div v-for="n in 6" :key="n" class="bg-white p-6 rounded-xl h-48 animate-pulse"><div class="h-6 bg-slate-200 rounded w-3/4"></div></div></div>
    <div v-else-if="!data?.data?.length" class="text-center py-12 bg-white rounded-xl"><p class="text-4xl mb-2">📭</p><p class="text-slate-500 font-semibold">Заявок не найдено</p></div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="req in data.data" :key="req.id" data-testid="request-card" class="bg-white p-6 rounded-xl shadow-sm hover:border-blue-500 border border-transparent transition-all">
        <div class="flex justify-between items-start mb-4">
          <NuxtLink :to="'/requests/' + req.id" class="font-bold text-slate-800 hover:text-blue-600">{{ req.circleName }}</NuxtLink>
          <StatusBadge :status="req.status" />
        </div>
        <p class="text-slate-600 mb-1">👤 {{ req.customer.name }} ({{ req.customer.age }} лет)</p>
        <p class="text-sm text-slate-400 mb-1">{{ req.category.icon }} {{ req.category.name }}</p>
        <p v-if="req.assignee" class="text-xs text-slate-400 mb-4">🧑‍🏫 {{ req.assignee.name }}</p>
        <div class="flex justify-between items-center pt-4 border-t border-slate-100">
          <span class="text-xs text-slate-400">{{ String(req.createdAt).slice(0, 10) }}</span>
          <select v-if="canPriorityFor(req)" :value="req.priority" @change="changePriority(req, ($event.target as HTMLSelectElement).value as Priority)" class="text-xs border border-slate-200 rounded px-2 py-1 bg-slate-50"><option value="high">Высокий</option><option value="medium">Средний</option><option value="low">Низкий</option></select>
          <PriorityBadge v-else :priority="req.priority" />
        </div>
      </div>
    </div>
    <div v-if="totalPages > 1" class="flex justify-center gap-2 mt-8"><button v-for="p in totalPages" :key="p" @click="currentPage = p; updateURL()" :class="['px-4 py-2 rounded-lg font-semibold', currentPage === p ? 'bg-blue-600 text-white' : 'bg-white text-slate-600']">{{ p }}</button></div>
  </div>
</template>
