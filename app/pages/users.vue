<script setup lang="ts">
definePageMeta({ layout: 'default', middleware: ['auth', 'admin'] })
const { user } = useSession()
const { data: users, refresh } = await useFetch('/api/users')
const roleNames: Record<string, string> = { client: 'Клиент', operator: 'Оператор', agent: 'Агент', admin: 'Админ' }
const editingId = ref('')
const editForm = ref({ name: '', role: '' })
const startEdit = (u: any) => { editingId.value = u.id; editForm.value = { name: u.name, role: u.role } }
const saveEdit = async (id: string) => {
  try { await $fetch('/api/users/' + id, { method: 'PATCH', body: editForm.value }); editingId.value = ''; await refresh() }
  catch (e: any) { alert(e.data?.message || 'Ошибка') }
}
const toggleActive = async (u: any) => {
  if (u.active) {
    const reason = prompt('Причина деактивации для «' + u.name + '»:', 'уволен')
    if (reason === null) return
    try { await $fetch('/api/users/' + u.id, { method: 'PATCH', body: { active: false, inactiveReason: reason } }); await refresh() }
    catch (e: any) { alert(e.data?.message || 'Ошибка') }
  } else {
    try { await $fetch('/api/users/' + u.id, { method: 'PATCH', body: { active: true } }); await refresh() }
    catch (e: any) { alert(e.data?.message || 'Ошибка') }
  }
}
</script>
<template>
  <div class="max-w-5xl">
    <h1 class="text-3xl font-bold text-slate-800 mb-2">Пользователи</h1>
    <p class="text-slate-500 mb-8">Управление ролями и доступом (только админ)</p>
    <div class="bg-white rounded-xl shadow-sm overflow-x-auto">
      <table class="w-full text-sm">
        <thead class="bg-slate-50 text-slate-500 text-left"><tr><th class="p-4">Имя</th><th class="p-4">Логин</th><th class="p-4">Роль</th><th class="p-4">Статус</th><th class="p-4">Действия</th></tr></thead>
        <tbody>
          <tr v-for="u in users" :key="u.id" class="border-t border-slate-100">
            <td class="p-4">
              <input v-if="editingId === u.id" v-model="editForm.name" class="border border-slate-300 rounded px-2 py-1 w-40">
              <span v-else class="font-semibold text-slate-700">{{ u.name }}</span>
            </td>
            <td class="p-4 text-slate-500">@{{ u.login }}</td>
            <td class="p-4">
              <select v-if="editingId === u.id && u.id !== user?.id" v-model="editForm.role" class="border border-slate-300 rounded px-2 py-1"><option value="client">Клиент</option><option value="operator">Оператор</option><option value="agent">Агент</option><option value="admin">Админ</option></select>
              <span v-else>{{ roleNames[u.role] }}</span>
            </td>
            <td class="p-4"><span v-if="u.active" class="text-green-600 font-semibold">активен</span><span v-else class="text-red-500">неактивен ({{ u.inactiveReason || 'деактивирован' }})</span></td>
            <td class="p-4 flex gap-2 flex-wrap">
              <template v-if="editingId === u.id">
                <button @click="saveEdit(u.id)" class="bg-blue-600 text-white px-3 py-1 rounded-lg">Сохранить</button>
                <button @click="editingId = ''" class="bg-slate-200 px-3 py-1 rounded-lg">Отмена</button>
              </template>
              <template v-else>
                <button @click="startEdit(u)" class="bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-lg">✏️ Изменить</button>
                <button v-if="u.id !== user?.id" @click="toggleActive(u)" :class="['px-3 py-1 rounded-lg text-white', u.active ? 'bg-red-500 hover:bg-red-600' : 'bg-green-600 hover:bg-green-700']">{{ u.active ? 'Деактивировать' : 'Активировать' }}</button>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
