<script setup>
definePageMeta({ layout: 'default' })

const profile = ref({
  name: 'Иванов Иван Иванович',
  email: 'ivanov@example.com',
  phone: '+7 (999) 123-45-67',
  role: 'Родитель',
  children: [
    { name: 'Алексей', age: 8 },
    { name: 'Мария', age: 10 }
  ]
})
</script>

<template>
  <div class="max-w-3xl">
    <h1 class="text-3xl font-bold text-slate-800 mb-2">Профиль</h1>
    <p class="text-slate-500 mb-8">Настройки пользователя</p>

    <div class="bg-white p-6 rounded-xl shadow-sm mb-6">
      <h2 class="text-xl font-bold text-slate-800 mb-4">Личные данные</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-semibold text-slate-600 mb-1">ФИО</label>
          <input v-model="profile.name" class="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none">
        </div>
        <div>
          <label class="block text-sm font-semibold text-slate-600 mb-1">Email</label>
          <input v-model="profile.email" type="email" class="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none">
        </div>
        <div>
          <label class="block text-sm font-semibold text-slate-600 mb-1">Телефон</label>
          <input v-model="profile.phone" class="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none">
        </div>
        <div>
          <label class="block text-sm font-semibold text-slate-600 mb-1">Роль</label>
          <input v-model="profile.role" disabled class="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-slate-500">
        </div>
      </div>
      <button class="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
        Сохранить изменения
      </button>
    </div>

    <div class="bg-white p-6 rounded-xl shadow-sm">
      <h2 class="text-xl font-bold text-slate-800 mb-4">Мои дети</h2>
      <div class="space-y-3">
        <div v-for="(child, idx) in profile.children" :key="idx" 
          class="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
          <div>
            <div class="font-semibold text-slate-800">{{ child.name }}</div>
            <div class="text-sm text-slate-500">{{ child.age }} лет</div>
          </div>
          <NuxtLink :to="'/requests'" class="text-blue-600 hover:underline text-sm">Заявки →</NuxtLink>
        </div>
      </div>
      <button class="mt-4 border-2 border-dashed border-slate-300 text-slate-600 px-6 py-2 rounded-lg hover:border-blue-500 hover:text-blue-600 transition">
        + Добавить ребёнка
      </button>
    </div>
  </div>
</template>
