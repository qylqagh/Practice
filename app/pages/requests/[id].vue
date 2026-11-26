<script setup lang="ts">
import type { ApiRequest, ApiStatus, ApiPriority } from '~/types/api'

definePageMeta({ layout: 'default' })
const route = useRoute()
const newComment = ref('')
const uiStore = useRequestUiStore()

const { data: request, pending, error, refresh } = await useFetch<ApiRequest>('/api/requests/' + route.params.id, {
  onResponseError({ response }) {
    if (response.status === 404) error.value = createError({ statusCode: 404, message: 'Заявка не найдена' })
    else if (response.status >= 500) error.value = createError({ statusCode: 500, message: 'Ошибка сервера' })
  }
})

// Изменение статуса (с правильным rollback через refresh)
const changeStatus = async (newStatus: ApiStatus) => {
  if (!request.value) return
  const oldStatus = request.value.status
  if (oldStatus === newStatus) return // не делаем ничего, если статус тот же
  
  request.value.status = newStatus // Optimistic update
  
  try {
    await $fetch('/api/requests/' + request.value.id, { 
      method: 'PATCH', 
      body: { status: newStatus } 
    })
    uiStore.setLastChange(request.value, 'status', oldStatus)
  } catch (e: any) {
    // Rollback: перезагружаем актуальные данные с сервера
    await refresh()
    alert('Ошибка: ' + (e.data?.message || 'Не удалось изменить статус'))
  }
}

// Изменение исполнителя
const changeAssignee = async (newAssignee: string) => {
  if (!request.value) return
  const oldAssignee = request.value.assignee
  request.value.assignee = newAssignee
  
  try {
    await $fetch('/api/requests/' + request.value.id, { 
      method: 'PATCH', 
      body: { assignee: newAssignee } 
    })
  } catch (e: any) {
    await refresh()
    alert('Ошибка при смене исполнителя')
  }
}

// Добавление комментария
const addComment = async () => {
  if (!newComment.value.trim() || !request.value) return
  const text = newComment.value
  newComment.value = ''
  
  try {
    const comment = await $fetch('/api/requests/' + request.value.id + '/comments', { 
      method: 'POST', 
      body: { text, author: 'Родитель' } 
    })
    request.value.comments.push(comment)
  } catch (e: any) {
    newComment.value = text
    alert('Ошибка при добавлении комментария')
  }
}

const retry = () => { error.value = null; refresh() }
</script>

<template>
  <div>
    <div v-if="error" class="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
      <p class="text-red-600 font-semibold mb-4">⚠️ {{ error.message }}</p>
      <button @click="retry" class="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">🔄 Повторить</button>
    </div>

    <div v-else-if="pending" class="animate-pulse">
      <div class="h-8 bg-slate-200 rounded w-1/4 mb-4"></div>
      <div class="bg-white p-6 rounded-xl shadow-sm mb-8"><div class="h-10 bg-slate-200 rounded w-3/4 mb-4"></div></div>
    </div>

    <div v-else-if="request" class="max-w-4xl">
      <NuxtLink to="/requests" class="text-blue-600 hover:underline mb-4 inline-block">← Назад к списку</NuxtLink>
      
      <div class="bg-white p-6 rounded-xl shadow-sm mb-8">
        <div class="flex justify-between items-start mb-4 flex-wrap gap-4">
          <div>
            <h1 class="text-3xl font-bold text-slate-800">{{ request.circleName }}</h1>
            <p class="text-slate-500 mt-1">👤 {{ request.childName }}, {{ request.childAge }} лет | 🎯 {{ request.direction }}</p>
          </div>
          <div class="flex flex-col items-end gap-2">
            <PriorityBadge :priority="request.priority" />
          </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-100">
          <div>
            <label class="block text-sm font-semibold text-slate-600 mb-1">Статус заявки</label>
            <select :value="request.status" @change="changeStatus(($event.target as HTMLSelectElement).value as ApiStatus)" class="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none">
              <option value="new">Новая</option>
              <option value="in_progress">На рассмотрении</option>
              <option value="approved">Одобрена</option>
              <option value="rejected">Отклонена</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-semibold text-slate-600 mb-1">Исполнитель</label>
            <select :value="request.assignee || 'Не назначен'" @change="changeAssignee(($event.target as HTMLSelectElement).value)" class="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none">
              <option value="Не назначен">Не назначен</option>
              <option value="Менеджер А">Менеджер А</option>
              <option value="Менеджер Б">Менеджер Б</option>
              <option value="Администратор">Администратор</option>
            </select>
          </div>
        </div>
        <p class="text-sm text-slate-400 mt-4">📅 Дата создания: {{ request.createdAt }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="bg-white p-6 rounded-xl shadow-sm">
          <h2 class="text-xl font-bold text-slate-800 mb-6">История заявки</h2>
          <div class="relative border-l-2 border-slate-200 ml-3 space-y-6">
            <div class="ml-6 relative">
              <div class="absolute -left-[31px] bg-blue-500 w-4 h-4 rounded-full border-4 border-white"></div>
              <p class="font-semibold text-slate-800">Заявка создана</p>
              <p class="text-sm text-slate-500">{{ request.createdAt }}</p>
            </div>
            <div v-if="request.status !== 'new'" class="ml-6 relative">
              <div class="absolute -left-[31px] bg-yellow-500 w-4 h-4 rounded-full border-4 border-white"></div>
              <p class="font-semibold text-slate-800">Начато рассмотрение</p>
            </div>
            <div v-if="request.status === 'approved' || request.status === 'rejected'" class="ml-6 relative">
              <div :class="['absolute -left-[31px] w-4 h-4 rounded-full border-4 border-white', request.status === 'approved' ? 'bg-green-500' : 'bg-red-500']"></div>
              <p class="font-semibold text-slate-800">{{ request.status === 'approved' ? 'Заявка одобрена' : 'Заявка отклонена' }}</p>
            </div>
          </div>
        </div>

        <div class="bg-white p-6 rounded-xl shadow-sm">
          <h2 class="text-xl font-bold text-slate-800 mb-6">Комментарии</h2>
          <div class="space-y-4 mb-6 max-h-64 overflow-y-auto">
            <div v-if="request.comments.length === 0" class="text-slate-400 text-center py-4">Комментариев пока нет</div>
            <div v-for="comment in request.comments" :key="comment.id" class="bg-slate-50 p-4 rounded-lg">
              <div class="flex justify-between items-center mb-2">
                <span class="font-semibold text-slate-700">{{ comment.author }}</span>
                <span class="text-xs text-slate-400">{{ comment.date }}</span>
              </div>
              <p class="text-slate-600 text-sm">{{ comment.text }}</p>
            </div>
          </div>
          <div class="flex gap-2">
            <input v-model="newComment" @keyup.enter="addComment" placeholder="Написать комментарий..." class="flex-1 border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500">
            <button @click="addComment" class="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">Отправить</button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-12">
      <h2 class="text-2xl font-bold text-slate-800">Заявка не найдена</h2>
      <NuxtLink to="/requests" class="text-blue-600 hover:underline mt-4 inline-block">Вернуться к списку</NuxtLink>
    </div>
  </div>
</template>
