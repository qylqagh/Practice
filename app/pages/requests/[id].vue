<script setup lang="ts">
definePageMeta({ layout: 'default' })
const route = useRoute()
const { getRequestById } = useRequests()
const request = computed(() => getRequestById(route.params.id as string))
const newComment = ref('')

const addComment = () => {
  if (!newComment.value.trim() || !request.value) return
  request.value.comments.push({
    id: Date.now().toString(),
    author: 'Родитель',
    text: newComment.value,
    date: new Date().toISOString().split('T')[0]
  })
  newComment.value = ''
}
</script>

<template>
  <div v-if="request" class="max-w-4xl">
    <NuxtLink to="/requests" class="text-blue-600 hover:underline mb-4 inline-block">← Назад к списку</NuxtLink>
    
    <div class="bg-white p-6 rounded-xl shadow-sm mb-8">
      <div class="flex justify-between items-start mb-4">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">{{ request.circleName }}</h1>
          <p class="text-slate-500 mt-1">👤 {{ request.childName }}, {{ request.childAge }} лет | 🎯 {{ request.direction }}</p>
        </div>
        <div class="flex flex-col items-end gap-2">
          <StatusBadge :status="request.status" />
          <PriorityBadge :priority="request.priority" />
        </div>
      </div>
      <p class="text-sm text-slate-400">📅 Дата создания: {{ request.createdAt }}</p>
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
            <p class="text-sm text-slate-500">Администратор взял заявку в работу</p>
          </div>
          <div v-if="request.status === 'approved' || request.status === 'rejected'" class="ml-6 relative">
            <div :class="['absolute -left-[31px] w-4 h-4 rounded-full border-4 border-white', request.status === 'approved' ? 'bg-green-500' : 'bg-red-500']"></div>
            <p class="font-semibold text-slate-800">{{ request.status === 'approved' ? 'Заявка одобрена' : 'Заявка отклонена' }}</p>
            <p class="text-sm text-slate-500">Окончательное решение принято</p>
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
</template>
