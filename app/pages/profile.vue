<script setup lang="ts">
definePageMeta({ layout: 'default', middleware: 'auth' })
const { user, fetchMe } = useSession()
const { data: requests } = await useFetch('/api/requests', { query: { limit: 100 } })
const { data: customers, refresh } = await useFetch('/api/customers')
const roleNames: Record<string, string> = { client: 'Клиент', operator: 'Оператор', agent: 'Агент · руководитель кружка', admin: 'Администратор' }
const newName = ref('')
const msg = ref('')
const newChild = ref({ name: '', age: 7 })
const showChildForm = ref(false)
onMounted(() => { newName.value = user.value?.name || '' })
const save = async () => {
  msg.value = ''
  try { await $fetch('/api/users/me', { method: 'PATCH', body: { name: newName.value } }); await fetchMe(); msg.value = '✅ Имя обновлено' }
  catch (e: any) { msg.value = '⚠️ ' + (e.data?.message || 'Ошибка') }
}
const addChild = async () => {
  if (!newChild.value.name.trim()) return
  try {
    await $fetch('/api/customers', { method: 'POST', body: { name: newChild.value.name, age: Number(newChild.value.age) } })
    newChild.value = { name: '', age: 7 }; showChildForm.value = false
    await refresh()
  } catch (e: any) { alert(e.data?.message || 'Ошибка') }
}
const removeChild = async (id: string, name: string) => {
  if (!confirm('Удалить ребенка «' + name + '»?')) return
  try { await $fetch('/api/customers/' + id, { method: 'DELETE' }); await refresh() }
  catch (e: any) { alert(e.data?.message || 'Ошибка') }
}
const mine = computed(() => requests.value?.data?.filter(r => r.assignee?.id === user.value?.id) || [])
const initials = computed(() => (user.value?.name || '?').split(' ').map(x => x[0]).join('').slice(0, 2))
</script>
<template>
  <div class="max-w-4xl">
    <h1 class="text-3xl font-bold text-slate-800 mb-8">Профиль</h1>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white p-6 rounded-xl shadow-sm">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">{{ initials }}</div>
          <div><p class="text-xl font-bold text-slate-800">{{ user?.name }}</p><p class="text-sm text-slate-500">@{{ user?.login }} · {{ roleNames[user?.role || ''] }}</p></div>
        </div>
        <label class="block text-sm font-semibold text-slate-600 mb-1">Изменить имя</label>
        <div class="flex gap-2">
          <input v-model="newName" class="flex-1 border border-slate-300 rounded-lg px-3 py-2">
          <button @click="save" class="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700">Сохранить</button>
        </div>
        <p v-if="msg" class="text-sm mt-2 font-semibold" :class="msg.startsWith('✅') ? 'text-green-600' : 'text-red-600'">{{ msg }}</p>
      </div>
      <div v-if="user?.role === 'client'" class="bg-white p-6 rounded-xl shadow-sm">
        <div class="flex justify-between items-center mb-4">
          <h2 class="font-bold text-slate-800">Мои дети</h2>
          <button @click="showChildForm = !showChildForm" class="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700">+ Добавить</button>
        </div>
        <div v-if="showChildForm" class="bg-slate-50 p-4 rounded-lg mb-4">
          <input v-model="newChild.name" placeholder="Имя ребенка" class="w-full border border-slate-300 rounded px-3 py-2 mb-2">
          <input v-model="newChild.age" type="number" min="1" max="18" placeholder="Возраст" class="w-full border border-slate-300 rounded px-3 py-2 mb-2">
          <div class="flex gap-2">
            <button @click="addChild" class="bg-green-600 text-white px-3 py-1 rounded-lg text-sm">Сохранить</button>
            <button @click="showChildForm = false" class="bg-slate-300 px-3 py-1 rounded-lg text-sm">Отмена</button>
          </div>
        </div>
        <div class="space-y-3">
          <div v-for="child in customers" :key="child.id" class="flex justify-between items-center bg-slate-50 p-4 rounded-lg">
            <p class="font-semibold text-slate-700">👤 {{ child.name }} · {{ child.age }} лет</p>
            <button @click="removeChild(child.id, child.name)" class="text-red-500 hover:text-red-700 text-sm">🗑 Удалить</button>
          </div>
          <p v-if="!customers || customers.length === 0" class="text-slate-400 text-center py-4">Дети не добавлены</p>
        </div>
      </div>
      <div v-else class="bg-white p-6 rounded-xl shadow-sm">
        <h2 class="font-bold text-slate-800 mb-4">Рабочая сводка</h2>
        <div class="grid grid-cols-3 gap-3 text-center">
          <div class="bg-slate-50 rounded-lg p-4"><div class="text-2xl font-bold">{{ mine.length }}</div><div class="text-xs text-slate-500">назначено мне</div></div>
          <div class="bg-slate-50 rounded-lg p-4"><div class="text-2xl font-bold">{{ mine.filter(r => r.status === 'new' || r.status === 'in_progress').length }}</div><div class="text-xs text-slate-500">в работе</div></div>
          <div class="bg-slate-50 rounded-lg p-4"><div class="text-2xl font-bold">{{ mine.filter(r => r.status === 'approved' || r.status === 'rejected').length }}</div><div class="text-xs text-slate-500">завершено</div></div>
        </div>
      </div>
    </div>
  </div>
</template>
