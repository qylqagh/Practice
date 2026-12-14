<script setup>
const { user } = useSession()
const links = [ { to: '/', label: 'Главная' }, { to: '/faq', label: 'FAQ' }, { to: '/help', label: 'Помощь' }, { to: '/articles', label: 'Статьи' } ]
</script>
<template>
  <header class="sticky top-0 z-40 backdrop-blur bg-slate-900/80 border-b border-slate-700/60">
    <div class="relative w-full px-6 lg:px-12 h-16 flex items-center justify-between">
      <NuxtLink to="/" class="text-white font-bold text-lg">🎯 Интегратор кружков</NuxtLink>
      <nav class="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition" active-class="text-white bg-slate-800">{{ l.label }}</NuxtLink>
      </nav>
      <NuxtLink v-if="user" to="/dashboard" class="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-500 transition">В кабинет</NuxtLink>
      <NuxtLink v-else to="/login" class="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-500 transition">Войти</NuxtLink>
    </div>
  </header>
</template>
