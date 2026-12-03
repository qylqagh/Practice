<script setup lang="ts">
definePageMeta({ layout: 'default', middleware: 'auth' })
const { data: categories } = await useFetch('/api/categories')
const { data: customers, refresh } = await useFetch('/api/customers')
const form = ref({ circleName: '', categoryId: '', customerId: '' })
const errMsg = ref('')
const loading = ref(false)
const showAddChild = ref(false)
const newChild = ref({ name: '', age: 7 })
const addChild = async () => {
  if (!newChild.value.name.trim()) return
  try {
    const c = await $fetch('/api/customers', { method: 'POST', body: { name: newChild.value.name, age: Number(newChild.value.age) } })
    form.value.customerId = c.id
    newChild.value = { name: '', age: 7 }; showAddChild.value = false
    await refresh()
  } catch (e: any) { alert(e.data?.message || 'Ошибка') }
}
const submit = async () => {
  if (loading.value) return
  errMsg.value = ''; loading.value = true
  try { await $fetch('/api/requests', { method: 'POST', body: form.value }); navigateTo('/requests') }
  catch (e: any) { loading.value = false; errMsg.value = e.data?.message || 'Ошибка' }
}
</script>
<template>
  <div class="max-w-4xl mx-auto">
    <NuxtLink to="/requests" class="text-blue-600 hover:underline mb-4 inline-block">← Назад</NuxtLink>
    <h1 class="text-3xl font-bold text-slate-800 mb-6">Новая заявка</h1>
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <form @submit.prevent="submit" class="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm space-y-4">
        <div>
          <label class="block text-sm font-semibold text-slate-600 mb-1">Ребёнок</label>
          <div class="flex gap-2">
            <select v-model="form.customerId" data-testid="child-select" class="flex-1 border border-slate-300 rounded-lg px-3 py-2" required>
              <option value="" disabled>Выберите ребёнка</option>
              <option v-for="c in customers" :key="c.id" :value="c.id">{{ c.name }} ({{ c.age }} лет)</option>
            </select>
            <button type="button" @click="showAddChild = !showAddChild" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">+ Добавить</button>
          </div>
        </div>
        <div v-if="showAddChild" class="bg-slate-50 p-4 rounded-lg">
          <input v-model="newChild.name" placeholder="Имя ребенка" class="w-full border border-slate-300 rounded px-3 py-2 mb-2">
          <input v-model="newChild.age" type="number" min="1" max="18" placeholder="Возраст" class="w-full border border-slate-300 rounded px-3 py-2 mb-2">
          <div class="flex gap-2">
            <button type="button" @click="addChild" class="bg-green-600 text-white px-3 py-1 rounded-lg text-sm">Сохранить</button>
            <button type="button" @click="showAddChild = false" class="bg-slate-300 px-3 py-1 rounded-lg text-sm">Отмена</button>
          </div>
        </div>
        <div><label class="block text-sm font-semibold text-slate-600 mb-1">Название кружка</label><input v-model="form.circleName" data-testid="circle-input" placeholder="Название кружка" aria-label="Название кружка" class="w-full border border-slate-300 rounded-lg px-3 py-2" required></div>
        <div><label class="block text-sm font-semibold text-slate-600 mb-1">Категория</label><select v-model="form.categoryId" data-testid="category-select" class="w-full border border-slate-300 rounded-lg px-3 py-2" required><option value="" disabled>Выберите</option><option v-for="c in categories" :key="c.id" :value="c.id">{{ c.icon }} {{ c.name }}</option></select></div>
        <p v-if="errMsg" class="bg-red-50 border border-red-200 rounded-lg p-3 text-red-600 text-sm font-semibold">⚠️ {{ errMsg }}</p>
        <button :disabled="loading" data-testid="create-submit" class="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50">{{ loading ? 'Создаём...' : 'Создать заявку' }}</button>
      </form>
      <div class="bg-white p-6 rounded-xl shadow-sm h-fit">
        <h2 class="font-bold text-slate-800 mb-4">Как это работает</h2>
        <ol class="space-y-3 text-sm text-slate-600 list-decimal list-inside">
          <li>Выберите ребёнка (или добавьте нового).</li>
          <li>Укажите кружок и категорию.</li>
          <li>Оператор проверит заявку и передаст руководителю.</li>
          <li>Решение придёт в комментариях к заявке.</li>
        </ol>
        <p class="text-xs text-slate-400 mt-4">Одобренную заявку удалить нельзя — обратитесь к оператору.</p>
      </div>
    </div>
  </div>
</template>
