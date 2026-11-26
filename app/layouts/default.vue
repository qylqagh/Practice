<script setup>
const isMobileMenuOpen = ref(false)
const toggleMenu = () => { isMobileMenuOpen.value = !isMobileMenuOpen.value }
</script>

<template>
  <div class="min-h-screen bg-slate-50">
    <!-- Мобильная шапка -->
    <header class="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center sticky top-0 z-50">
      <div class="font-bold flex items-center gap-2">🎯 WorkFlow</div>
      <button @click="toggleMenu" class="text-2xl">☰</button>
    </header>

    <!-- Мобильное меню (выезжающее) -->
    <div v-if="isMobileMenuOpen" class="md:hidden fixed inset-0 bg-slate-900 z-40 p-6">
      <button @click="toggleMenu" class="absolute top-4 right-4 text-white text-2xl">✕</button>
      <nav class="flex flex-col gap-4 mt-16">
        <NuxtLink to="/dashboard" @click="toggleMenu" class="text-white text-lg py-3 border-b border-slate-700">📊 Дашборд</NuxtLink>
        <NuxtLink to="/requests" @click="toggleMenu" class="text-white text-lg py-3 border-b border-slate-700">📋 Заявки</NuxtLink>
        <NuxtLink to="/profile" @click="toggleMenu" class="text-white text-lg py-3 border-b border-slate-700">👤 Профиль</NuxtLink>
        <NuxtLink to="/" @click="toggleMenu" class="text-blue-400 text-lg py-3">🏠 На главную</NuxtLink>
      </nav>
    </div>

    <div class="flex">
      <!-- Десктопное боковое меню -->
      <aside class="hidden md:block w-64 bg-slate-900 text-white fixed h-full p-6">
        <div class="text-xl font-bold mb-8 flex items-center gap-2">🎯 WorkFlow</div>
        <nav class="flex flex-col gap-2">
          <NuxtLink to="/dashboard" class="px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">📊 Дашборд</NuxtLink>
          <NuxtLink to="/requests" class="px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">📋 Заявки</NuxtLink>
          <NuxtLink to="/profile" class="px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">👤 Профиль</NuxtLink>
          <div class="border-t border-slate-700 my-4"></div>
          <NuxtLink to="/" class="px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors text-blue-400">🏠 На главную</NuxtLink>
        </nav>
      </aside>

      <!-- Контент -->
      <main class="flex-1 md:ml-64 p-4 md:p-8">
        <slot />
      </main>
    </div>
  </div>
</template>
