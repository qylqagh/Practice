<script setup lang="ts">
import type { ApiRequest, ApiStatus, ApiPriority } from '~/types/api'

definePageMeta({ layout: 'default' })
const route = useRoute()
const router = useRouter()
const preferencesStore = usePreferencesStore()

const searchQuery = ref((route.query.search as string) || '')
const statusFilter = ref((route.query.status as ApiStatus) || 'all')
const priorityFilter = ref((route.query.priority as ApiPriority) || 'all')
const currentPage = ref(Number(route.query.page) || 1)

let searchTimeout: ReturnType<typeof setTimeout>
const debouncedSearch = ref('')

watch(searchQuery, (newVal) => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    debouncedSearch.value = newVal
    currentPage.value = 1
    updateURL()
  }, 300)
})

const updateURL = () => {
  const query: any = {}
  if (debouncedSearch.value) query.search = debouncedSearch.value
  if (statusFilter.value !== 'all') query.status = statusFilter.value
  if (priorityFilter.value !== 'all') query.priority = priorityFilter.value
  if (currentPage.value > 1) query.page = currentPage.value
  router.replace({ query })
}

const { data, pending, error, refresh } = await useFetch('/api/requests', {
  query: computed(() => ({
    search: debouncedSearch.value,
    status: statusFilter.value,
    priority: priorityFilter.value,
    page: currentPage.value,
    limit: preferencesStore.itemsPerPage
  })),
  onResponseError({ response }) {
    if (response.status === 429) error.value = createError({ statusCode: 429, message: 'Слишком много запросов' })
    else if (response.status >= 500) error.value = createError({ statusCode: 500, message: 'Ошибка сервера' })
  }
})

const onStatusChange = (value: ApiStatus | 'all') => { statusFilter.value = value; currentPage.value = 1; updateURL() }
const onPriorityChange = (value: ApiPriority | 'all') => { priorityFilter.value = value; currentPage.value = 1; updateURL() }
const retry = () => { error.value = null; refresh() }
const totalPages = computed(() => data.value ? Math.ceil(data.value.total / preferencesStore.itemsPerPage) : 1)
const goToPage = (page: number) => { currentPage.value = page; updateURL() }

const changePriorityOptimistic = async (req: ApiRequest, newPriority: ApiPriority) => {
  const oldPriority = req.priority
  const uiStore = useRequestUiStore()
  
  req.priority = newPriority
  
  try {
    await $fetch('/api/requests/' + req.id, { method: 'PATCH', body: { priority: newPriority } })
    uiStore.setLastChange(req, 'priority', oldPriority)
  } catch (e: any) {
    await refresh()
    alert('Ошибка: ' + (e.data?.message || 'Не удалось изменить приоритет'))
  }
}
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold text-slate-800 mb-2">Заявки на кружки</h1>
    <p class="text-slate-500 mb-8">Управление записями детей (с Optimistic Update)</p>

    <div class="flex flex-col md:flex-row gap-4 mb-8 bg-white p-4 rounded-xl shadow-sm">
      <div class="flex-1">
        <label class="block text-sm font-semibold text-slate-600 mb-1">Поиск</label>
        <input v-model="searchQuery" placeholder="Название кружка или имя..." class="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
      </div>
      <div>
        <label class="block text-sm font-semibold text-slate-600 mb-1">Статус</label>
        <select :value="statusFilter" @change="onStatusChange(($event.target as HTMLSelectElement).value as ApiStatus | 'all')" class="border border-slate-300 rounded-lg px-3 py-2 min-w-[180px]">
          <option value="all">Все статусы</option>
          <option value="new">Новая</option>
          <option value="in_progress">На рассмотрении</option>
          <option value="approved">Одобрена</option>
          <option value="rejected">Отклонена</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-semibold text-slate-600 mb-1">Приоритет</label>
        <select :value="priorityFilter" @change="onPriorityChange(($event.target as HTMLSelectElement).value as ApiPriority | 'all')" class="border border-slate-300 rounded-lg px-3 py-2 min-w-[180px]">
          <option value="all">Любой</option>
          <option value="high">Высокий</option>
          <option value="medium">Средний</option>
          <option value="low">Низкий</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-semibold text-slate-600 mb-1">Показывать по</label>
        <select :value="preferencesStore.itemsPerPage" @change="preferencesStore.setItemsPerPage(Number(($event.target as HTMLSelectElement).value))" class="border border-slate-300 rounded-lg px-3 py-2 min-w-[100px]">
          <option :value="6">6</option>
          <option :value="12">12</option>
        </select>
      </div>
    </div>

    <div v-if="error" class="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
      <p class="text-red-600 font-semibold mb-4">⚠️ {{ error.message }}</p>
      <button @click="retry" class="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">🔄 Повторить</button>
    </div>

    <div v-else-if="pending" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="n in preferencesStore.itemsPerPage" :key="n" class="bg-white p-6 rounded-xl h-48 animate-pulse"><div class="h-6 bg-slate-200 rounded w-3/4 mb-4"></div></div>
    </div>

    <div v-else-if="!data?.data || data.data.length === 0" class="text-center py-12 bg-white rounded-xl">
      <p class="text-4xl mb-2">📭</p>
      <p class="text-slate-500 font-semibold">Заявок не найдено</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="req in data.data" :key="req.id" class="bg-white p-6 rounded-xl shadow-sm border border-transparent hover:border-blue-500 transition-all group">
        <div class="flex justify-between items-start mb-4">
          <NuxtLink :to="'/requests/' + req.id" class="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{{ req.circleName }}</NuxtLink>
          <StatusBadge :status="req.status" />
        </div>
        <p class="text-slate-600 mb-1">👤 {{ req.childName }} ({{ req.childAge }} лет)</p>
        <p class="text-sm text-slate-400 mb-4">🎯 {{ req.direction }}</p>
        
        <div class="flex justify-between items-center pt-4 border-t border-slate-100">
          <span class="text-xs text-slate-400">📅 {{ req.createdAt }}</span>
          <select :value="req.priority" @change="changePriorityOptimistic(req, ($event.target as HTMLSelectElement).value as ApiPriority)" class="text-xs border border-slate-200 rounded px-2 py-1 bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="high">Высокий</option>
            <option value="medium">Средний</option>
            <option value="low">Низкий</option>
          </select>
        </div>
      </div>
    </div>

    <div v-if="data && totalPages > 1" class="flex justify-center gap-2 mt-8">
      <button v-for="page in totalPages" :key="page" @click="goToPage(page)" :class="['px-4 py-2 rounded-lg font-semibold transition', currentPage === page ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100']">{{ page }}</button>
    </div>
  </div>
</template>
