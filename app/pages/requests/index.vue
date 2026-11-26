<script setup lang="ts">
import type { ApiRequest, ApiStatus, ApiPriority } from '~/types/api'

definePageMeta({ layout: 'default' })

const route = useRoute()
const router = useRouter()

// Получаем параметры из URL
const searchQuery = ref((route.query.search as string) || '')
const statusFilter = ref((route.query.status as ApiStatus) || 'all')
const priorityFilter = ref((route.query.priority as ApiPriority) || 'all')
const currentPage = ref(Number(route.query.page) || 1)
const limit = 6

// Debounce для поиска
let searchTimeout: ReturnType<typeof setTimeout>
const debouncedSearch = ref('')

watch(searchQuery, (newVal) => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    debouncedSearch.value = newVal
    currentPage.value = 1 // Сбрасываем на первую страницу при новом поиске
    updateURL()
  }, 300)
})

// Функция обновления URL
const updateURL = () => {
  const query: any = {}
  if (debouncedSearch.value) query.search = debouncedSearch.value
  if (statusFilter.value !== 'all') query.status = statusFilter.value
  if (priorityFilter.value !== 'all') query.priority = priorityFilter.value
  if (currentPage.value > 1) query.page = currentPage.value
  
  router.replace({ query })
}

// Запрос к API через useFetch
const { data, pending, error, refresh } = await useFetch('/api/requests', {
  query: computed(() => ({
    search: debouncedSearch.value,
    status: statusFilter.value,
    priority: priorityFilter.value,
    page: currentPage.value,
    limit
  })),
  // Обработка ошибок
  onResponseError({ response }) {
    if (response.status === 429) {
      error.value = createError({ statusCode: 429, message: 'Слишком много запросов. Подождите немного.' })
    } else if (response.status >= 500) {
      error.value = createError({ statusCode: 500, message: 'Ошибка сервера. Попробуйте позже.' })
    }
  }
})

// Обработчики изменения фильтров
const onStatusChange = (value: ApiStatus | 'all') => {
  statusFilter.value = value
  currentPage.value = 1
  updateURL()
}

const onPriorityChange = (value: ApiPriority | 'all') => {
  priorityFilter.value = value
  currentPage.value = 1
  updateURL()
}

const retry = () => {
  error.value = null
  refresh()
}

// Пагинация
const totalPages = computed(() => {
  if (!data.value) return 1
  return Math.ceil(data.value.total / limit)
})

const goToPage = (page: number) => {
  currentPage.value = page
  updateURL()
}
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold text-slate-800 mb-2">Заявки на кружки</h1>
    <p class="text-slate-500 mb-8">Управление записями детей</p>

    <!-- Фильтры -->
    <div class="flex flex-col md:flex-row gap-4 mb-8 bg-white p-4 rounded-xl shadow-sm">
      <div class="flex-1">
        <label class="block text-sm font-semibold text-slate-600 mb-1">Поиск</label>
        <input 
          v-model="searchQuery" 
          placeholder="Название кружка или имя ребёнка..." 
          class="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>
      <div>
        <label class="block text-sm font-semibold text-slate-600 mb-1">Статус</label>
        <select 
          :value="statusFilter" 
          @change="onStatusChange(($event.target as HTMLSelectElement).value as ApiStatus | 'all')"
          class="border border-slate-300 rounded-lg px-3 py-2 min-w-[180px] focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="all">Все статусы</option>
          <option value="new">Новая</option>
          <option value="in_progress">На рассмотрении</option>
          <option value="approved">Одобрена</option>
          <option value="rejected">Отклонена</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-semibold text-slate-600 mb-1">Приоритет</label>
        <select 
          :value="priorityFilter" 
          @change="onPriorityChange(($event.target as HTMLSelectElement).value as ApiPriority | 'all')"
          class="border border-slate-300 rounded-lg px-3 py-2 min-w-[180px] focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="all">Любой</option>
          <option value="high">Высокий</option>
          <option value="medium">Средний</option>
          <option value="low">Низкий</option>
        </select>
      </div>
    </div>

    <!-- Состояние ошибки -->
    <div v-if="error" class="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
      <p class="text-red-600 font-semibold mb-4">⚠️ {{ error.message || 'Произошла ошибка при загрузке' }}</p>
      <button @click="retry" class="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">
        🔄 Повторить запрос
      </button>
    </div>

    <!-- Состояние загрузки (скелетоны) -->
    <div v-else-if="pending" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="n in limit" :key="n" class="bg-white p-6 rounded-xl h-48 animate-pulse">
        <div class="h-6 bg-slate-200 rounded w-3/4 mb-4"></div>
        <div class="h-4 bg-slate-200 rounded w-1/2 mb-2"></div>
        <div class="h-4 bg-slate-200 rounded w-1/3"></div>
      </div>
    </div>

    <!-- Пустой список -->
    <div v-else-if="!data?.data || data.data.length === 0" class="text-center py-12 bg-white rounded-xl">
      <p class="text-4xl mb-2">📭</p>
      <p class="text-slate-500 font-semibold">Заявок не найдено</p>
      <p class="text-slate-400 text-sm mt-2">Попробуйте изменить параметры поиска</p>
    </div>

    <!-- Список заявок -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <NuxtLink 
        v-for="req in data.data" 
        :key="req.id" 
        :to="'/requests/' + req.id" 
        class="bg-white p-6 rounded-xl shadow-sm border border-transparent hover:border-blue-500 hover:shadow-md transition-all group"
      >
        <div class="flex justify-between items-start mb-4">
          <h3 class="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{{ req.circleName }}</h3>
          <StatusBadge :status="req.status" />
        </div>
        <p class="text-slate-600 mb-1">👤 {{ req.childName }} ({{ req.childAge }} лет)</p>
        <p class="text-sm text-slate-400 mb-4">🎯 {{ req.direction }}</p>
        <div class="flex justify-between items-center pt-4 border-t border-slate-100">
          <span class="text-xs text-slate-400">📅 {{ req.createdAt }}</span>
          <PriorityBadge :priority="req.priority" />
        </div>
      </NuxtLink>
    </div>

    <!-- Пагинация -->
    <div v-if="data && totalPages > 1" class="flex justify-center gap-2 mt-8">
      <button 
        v-for="page in totalPages" 
        :key="page"
        @click="goToPage(page)"
        :class="['px-4 py-2 rounded-lg font-semibold transition', 
          currentPage === page ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100']"
      >
        {{ page }}
      </button>
    </div>
  </div>
</template>
