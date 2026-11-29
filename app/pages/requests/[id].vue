<script setup lang="ts">
import type { RequestDTO, Status, Priority } from '../../../shared/types'
definePageMeta({ layout: 'default', middleware: 'auth' })
const route = useRoute()
const { user } = useSession()
const uiStore = useRequestUiStore()
const newComment = ref('')
const sending = ref(false)
const isAssignedAgent = computed(() => user.value?.role === 'agent' && request.value?.assignee?.id === user.value?.id)
const canWork = computed(() => ['operator', 'admin'].includes(user.value?.role || '') || isAssignedAgent.value)
const canAssign = computed(() => ['operator', 'admin'].includes(user.value?.role || ''))
const canDelete = computed(() => ['operator', 'admin'].includes(user.value?.role || '') || (user.value?.role === 'client' && request.value?.status !== 'approved'))
const { data: request, pending, error, refresh } = await useFetch<RequestDTO>('/api/requests/' + route.params.id)
const { data: users } = await useFetch('/api/users?forAssignee=true', { immediate: canAssign.value })
const changeStatus = async (s: Status) => {
  if (!request.value) return
  const old = request.value.status; request.value.status = s
  try { await $fetch('/api/requests/' + request.value.id, { method: 'PATCH', body: { status: s } }); uiStore.setLastChange(request.value, 'status', old) }
  catch (e: any) { await refresh(); alert(e.data?.message || 'Ошибка') }
}
const changePriority = async (p: Priority) => {
  if (!request.value) return
  const old = request.value.priority; request.value.priority = p
  try { await $fetch('/api/requests/' + request.value.id, { method: 'PATCH', body: { priority: p } }); uiStore.setLastChange(request.value, 'priority', old) }
  catch (e: any) { await refresh(); alert(e.data?.message || 'Ошибка') }
}
const changeAssignee = async (id: string) => {
  if (!request.value) return
  try { await $fetch('/api/requests/' + request.value.id, { method: 'PATCH', body: { assigneeId: id || null } }); await refresh() }
  catch (e: any) { await refresh(); alert(e.data?.message || 'Ошибка') }
}
const remove = async () => {
  if (!request.value || !confirm('Удалить заявку «' + request.value.circleName + '»?')) return
  try { await $fetch('/api/requests/' + request.value.id, { method: 'DELETE' }); navigateTo('/requests') }
  catch (e: any) { alert(e.data?.message || 'Ошибка') }
}
const addComment = async () => {
  if (sending.value || !newComment.value.trim() || !request.value) return
  sending.value = true
  const text = newComment.value; newComment.value = ''
  try { const c = await $fetch('/api/requests/' + request.value.id + '/comments', { method: 'POST', body: { text } }); request.value.comments.push(c as any) }
  catch (e: any) { newComment.value = text; alert(e.data?.message || 'Ошибка') }
  finally { sending.value = false }
}
</script>
<template>
  <div>
    <div v-if="error" class="bg-red-50 border border-red-200 rounded-xl p-6 text-center"><p class="text-red-600 font-semibold mb-4">{{ error.message }}</p><button @click="refresh()" data-testid="retry-button" class="bg-red-600 text-white px-6 py-2 rounded-lg">🔄 Повторить</button></div>
    <div v-else-if="pending" class="animate-pulse"><div class="h-8 bg-slate-200 rounded w-1/4 mb-4"></div><div class="bg-white p-6 rounded-xl h-40"></div></div>
    <div v-else-if="request" class="max-w-4xl">
      <div class="flex justify-between items-center mb-4">
        <NuxtLink to="/requests" class="text-blue-600 hover:underline">← Назад к списку</NuxtLink>
        <button v-if="canDelete" @click="remove" data-testid="delete-request" class="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700">🗑 Удалить</button>
      </div>
      <div class="bg-white p-6 rounded-xl shadow-sm mb-8">
        <div class="flex justify-between items-start flex-wrap gap-4">
          <div>
            <h1 class="text-3xl font-bold text-slate-800">{{ request.circleName }}</h1>
            <p class="text-slate-500 mt-1">👤 {{ request.customer.name }}, {{ request.customer.age }} лет | {{ request.category.icon }} {{ request.category.name }}</p>
            <p class="text-xs text-slate-400 font-mono mt-2">ID: {{ request.id }}</p>
          </div>
          <StatusBadge :status="request.status" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-100">
          <div v-if="canWork"><label class="block text-sm font-semibold text-slate-600 mb-1">Статус</label>
            <select :value="request.status" data-testid="status-select" @change="changeStatus(($event.target as HTMLSelectElement).value as Status)" class="w-full border border-slate-300 rounded-lg px-3 py-2"><option value="new">Новая</option><option value="in_progress">На рассмотрении</option><option value="approved">Одобрена</option><option value="rejected">Отклонена</option></select></div>
          <div v-if="canWork"><label class="block text-sm font-semibold text-slate-600 mb-1">Приоритет</label>
            <select :value="request.priority" @change="changePriority(($event.target as HTMLSelectElement).value as Priority)" class="w-full border border-slate-300 rounded-lg px-3 py-2"><option value="high">Высокий</option><option value="medium">Средний</option><option value="low">Низкий</option></select></div>
          <div v-if="canAssign"><label class="block text-sm font-semibold text-slate-600 mb-1">Исполнитель</label>
            <select :value="request.assignee?.id || ''" data-testid="assignee-select" @change="changeAssignee(($event.target as HTMLSelectElement).value)" class="w-full border border-slate-300 rounded-lg px-3 py-2"><option value="">Не назначен</option><option v-for="u in users" :key="u.id" :value="u.id" :disabled="!u.active">{{ u.name }}{{ !u.active ? ' (' + (u.inactiveReason || 'деактивирован') + ')' : '' }}</option></select></div>
        </div>
      </div>
      <div class="bg-white p-6 rounded-xl shadow-sm">
        <h2 class="text-xl font-bold text-slate-800 mb-6">Комментарии</h2>
        <div class="space-y-4 mb-6 max-h-64 overflow-y-auto">
          <div v-if="!request.comments.length" class="text-slate-400 text-center py-4">Комментариев пока нет</div>
          <div v-for="c in request.comments" :key="c.id" data-testid="comment-item" class="bg-slate-50 p-4 rounded-lg"><div class="flex justify-between mb-2"><span class="font-semibold text-slate-700">{{ c.author.name }}</span><span class="text-xs text-slate-400">{{ String(c.createdAt).slice(0, 10) }}</span></div><p class="text-slate-600 text-sm">{{ c.text }}</p></div>
        </div>
        <div class="flex gap-2"><input v-model="newComment" data-testid="comment-input" @keyup.enter="addComment" placeholder="Написать комментарий..." class="flex-1 border border-slate-300 rounded-lg px-3 py-2"><button @click="addComment" :disabled="sending" data-testid="comment-send" class="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50">Отправить</button></div>
      </div>
    </div>
  </div>
</template>
