<script setup lang="ts">
definePageMeta({ layout: 'public' })
</script>
<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 p-4">
    <div class="bg-white p-12 rounded-2xl shadow-xl text-center max-w-2xl">
      <h1 class="text-5xl font-bold text-slate-800 mb-4">🎯 WorkFlow</h1>
      <p class="text-xl text-slate-600 mb-8">Система управления заявками на кружки</p>
      <div class="space-y-4">
        <NuxtLink to="/login" class="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition shadow-lg">Войти в систему</NuxtLink>
        <p class="text-sm text-slate-500 mt-6">Для просмотра заявок необходимо авторизоваться</p>
      </div>
    </div>
  </div>
</template>
