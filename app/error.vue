<script setup>
const props = defineProps({ error: Object })
const is404 = computed(() => props.error?.statusCode === 404)
useHead({ title: is404.value ? 'Страница не найдена | Интегратор детских кружков' : 'Ошибка | Интегратор детских кружков' })
</script>
<template>
  <div class="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
    <div class="text-center max-w-md">
      <div class="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400 mb-4">{{ error?.statusCode || 500 }}</div>
      <h1 class="text-2xl font-bold mb-3">{{ is404 ? 'Страница не найдена' : 'Что-то пошло не так' }}</h1>
      <p class="text-slate-400 mb-8">{{ is404 ? 'Такой статьи или страницы не существует. Проверьте адрес или вернитесь на главную.' : (error?.message || 'Внутренняя ошибка сервера.') }}</p>
      <div class="flex justify-center gap-4">
        <NuxtLink to="/" class="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-semibold transition">На главную</NuxtLink>
        <NuxtLink to="/articles" class="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl font-semibold transition">Статьи</NuxtLink>
      </div>
    </div>
  </div>
</template>
