<script setup>
definePageMeta({ layout: 'public' })
const form = ref({ login: '', password: '' })

const handleLogin = () => {
  // Заглушка — в реальности здесь будет запрос к бэкенду
  navigateTo('/dashboard')
}
</script>

<template>
  <div class="bg-white p-8 rounded-xl shadow-sm w-full max-w-md">
    <h2 class="text-2xl font-bold mb-2 text-slate-800">Вход в систему</h2>
    <p class="text-slate-500 mb-6 text-sm">Введите данные для доступа к личному кабинету</p>
    
    <form @submit.prevent="handleLogin" class="space-y-4">
      <div>
        <label class="block text-sm font-semibold text-slate-600 mb-1">Логин</label>
        <input v-model="form.login" class="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" placeholder="ivanov">
      </div>
      <div>
        <label class="block text-sm font-semibold text-slate-600 mb-1">Пароль</label>
        <input v-model="form.password" type="password" class="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" placeholder="••••••••">
      </div>
      <button type="submit" class="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition">
        Войти
      </button>
    </form>

    <div class="mt-6 pt-6 border-t border-slate-200 text-center">
      <p class="text-sm text-slate-500">Демо-доступ: любой логин и пароль</p>
    </div>
  </div>
</template>
