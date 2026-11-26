<script setup lang="ts">
import type { RequestStatus, RequestPriority } from '~/composables/useRequests'
definePageMeta({ layout: 'default' })
const { requests } = useRequests()
const statusFilter = ref<RequestStatus | 'all'>('all')
const priorityFilter = ref<RequestPriority | 'all'>('all')
const isLoading = ref(true)

onMounted(() => { setTimeout(() => { isLoading.value = false }, 600) })

const filteredRequests = computed(() => {
  return requests.value.filter(req => {
    const matchStatus = statusFilter.value === 'all' || req.status === statusFilter.value
    const matchPriority = priorityFilter.value === 'all' || req.priority === priorityFilter.value
    return matchStatus && matchPriority
  })
})
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold text-slate-800 mb-2">Заявки на кружки</h1>
    <p class="text-slate-500 mb-8">Управление записями детей</p>

    <div class="flex gap-4 mb-8 bg-white p-4 rounded-xl shadow-sm">
      <div>
        <label class="block text-sm font-semibold text-slate-600 mb-1">Статус</label>
        <select v-model="statusFilter" class="border border-slate-300 rounded-lg px-3 py-2 min-w-[180px] focus:ring-2 focus:ring-blue-500 outline-none">
          <option value="all">Все статусы</option>
          <option value="new">Новая</option>
          <option value="in_progress">На рассмотрении</option>
          <option value="approved">Одобрена</option>
          <option value="rejected">Отклонена</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-semibold text-slate-600 mb-1">Приоритет</label>
        <select v-model="priorityFilter" class="border border-slate-300 rounded-lg px-3 py-2 min-w-[180px] focus:ring-2 focus:ring-blue-500 outline-none">
          <option value="all">Любой</option>
          <option value="high">Высокий</option>
          <option value="medium">Средний</option>
          <option value="low">Низкий</option>
        </select>
      </div>
    </div>

    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="n in 3" :key="n" class="bg-white p-6 rounded-xl h-40 animate-pulse"></div>
    </div>

    <div v-else-if="filteredRequests.length === 0" class="text-center py-12 bg-white rounded-xl">
      <p class="text-4xl mb-2">📭</p>
      <p class="text-slate-500">Заявок не найдено</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <NuxtLink v-for="req in filteredRequests" :key="req.id" :to="'/requests/' + req.id" 
        class="bg-white p-6 rounded-xl shadow-sm border border-transparent hover:border-blue-500 hover:shadow-md transition-all group">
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
  </div>
</template>
