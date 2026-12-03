<script setup lang="ts">
definePageMeta({ layout: 'public', middleware: ['guest'] })
const { login } = useSession()
const form = ref({ login: '', password: '' })
const show = ref(false)
const errMsg = ref('')
const loading = ref(false)
const submit = async () => {
  errMsg.value = ''; loading.value = true
  try { await login(form.value.login, form.value.password); navigateTo('/dashboard') }
  catch (e: any) { errMsg.value = e.data?.message || 'Ошибка входа' }
  finally { loading.value = false }
}
</script>
<template>
  <div class="min-h-[70vh] flex items-center justify-center p-4">
    <div class="bg-white p-8 rounded-xl shadow-sm w-full max-w-md">
      <h2 class="text-2xl font-bold mb-6 text-slate-800">Вход в систему</h2>
      <form @submit.prevent="submit" class="space-y-4">
        <input v-model="form.login" data-testid="login" placeholder="Логин" class="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
        <div class="relative">
          <input v-model="form.password" :type="show ? 'text' : 'password'" data-testid="password" placeholder="Пароль" class="w-full border border-slate-300 p-3 pr-12 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
          <button type="button" @click="show = !show" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">{{ show ? '🙈' : '👁️' }}</button>
        </div>
        <p v-if="errMsg" class="text-red-600 text-sm font-semibold">⚠️ {{ errMsg }}</p>
        <button :disabled="loading" data-testid="login-submit" class="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50">{{ loading ? 'Входим...' : 'Войти' }}</button>
      </form>
    </div>
  </div>
</template>
