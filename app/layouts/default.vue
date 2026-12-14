<script setup>
const { user, logout, fetchMe } = useSession()
const isMobileMenuOpen = ref(false)
const hydrated = ref(false)
onMounted(() => { hydrated.value = true; if (!user.value) fetchMe() })
const roleNames = { client: 'Клиент', operator: 'Оператор', agent: 'Агент', admin: 'Админ' }
</script>
<template>
  <div class="min-h-screen bg-slate-50" :data-hydrated="hydrated">
    <header class="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center sticky top-0 z-50">
      <div class="font-bold">🎯 Интегратор детских кружков</div>
      <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="text-2xl">☰</button>
    </header>
    <div v-if="isMobileMenuOpen" class="md:hidden fixed inset-0 bg-slate-900 z-40 p-6">
      <button @click="isMobileMenuOpen = false" class="absolute top-4 right-4 text-white text-2xl">✕</button>
      <nav class="flex flex-col gap-4 mt-16">
        <NuxtLink to="/dashboard" @click="isMobileMenuOpen = false" class="text-white text-lg py-3 border-b border-slate-700">📊 Дашборд</NuxtLink>
        <NuxtLink to="/requests" @click="isMobileMenuOpen = false" class="text-white text-lg py-3 border-b border-slate-700">📋 Заявки</NuxtLink>
        <NuxtLink to="/notifications" @click="isMobileMenuOpen = false" class="text-white text-lg py-3 border-b border-slate-700">🔔 Уведомления</NuxtLink>
        <NuxtLink v-if="user?.role === 'admin'" to="/users" @click="isMobileMenuOpen = false" class="text-white text-lg py-3 border-b border-slate-700">👥 Пользователи</NuxtLink>
        <NuxtLink v-if="user?.role === 'admin'" to="/admin/sla" @click="isMobileMenuOpen = false" class="text-white text-lg py-3 border-b border-slate-700">⏱ SLA</NuxtLink>
        <NuxtLink v-if="user?.role === 'admin'" to="/admin/analytics" @click="isMobileMenuOpen = false" class="text-white text-lg py-3 border-b border-slate-700">📈 Аналитика</NuxtLink>
        <NuxtLink to="/profile" @click="isMobileMenuOpen = false" class="text-white text-lg py-3 border-b border-slate-700">👤 Профиль</NuxtLink>
        <div class="my-3 border-t border-slate-700"></div>
        <NuxtLink to="/" @click="isMobileMenuOpen = false" class="text-white text-lg py-3 border-b border-slate-700">🏠 Сайт-главная</NuxtLink>
        <NuxtLink to="/faq" @click="isMobileMenuOpen = false" class="text-white text-lg py-3 border-b border-slate-700">❓ FAQ</NuxtLink>
        <NuxtLink to="/help" @click="isMobileMenuOpen = false" class="text-white text-lg py-3 border-b border-slate-700">🆘 Помощь</NuxtLink>
        <NuxtLink to="/articles" @click="isMobileMenuOpen = false" class="text-white text-lg py-3 border-b border-slate-700">📰 Статьи</NuxtLink>
        <button @click="logout" data-testid="logout" class="text-red-400 text-lg py-3 text-left">🚪 Выйти</button>
      </nav>
    </div>
    <div class="flex">
      <aside class="hidden md:flex flex-col w-64 bg-slate-900 text-white fixed h-full p-6 overflow-y-auto">
        <div class="text-xl font-bold mb-8">🎯 Интегратор детских кружков</div>
        <nav class="flex flex-col gap-2">
          <NuxtLink to="/dashboard" class="px-4 py-3 rounded-lg hover:bg-slate-800">📊 Дашборд</NuxtLink>
          <NuxtLink to="/requests" class="px-4 py-3 rounded-lg hover:bg-slate-800">📋 Заявки</NuxtLink>
          <NuxtLink to="/notifications" class="px-4 py-3 rounded-lg hover:bg-slate-800">🔔 Уведомления</NuxtLink>
          <NuxtLink v-if="user?.role === 'admin'" to="/users" class="px-4 py-3 rounded-lg hover:bg-slate-800">👥 Пользователи</NuxtLink>
          <NuxtLink v-if="user?.role === 'admin'" to="/admin/sla" class="px-4 py-3 rounded-lg hover:bg-slate-800">⏱ SLA</NuxtLink>
          <NuxtLink v-if="user?.role === 'admin'" to="/admin/analytics" class="px-4 py-3 rounded-lg hover:bg-slate-800">📈 Аналитика</NuxtLink>
          <NuxtLink to="/profile" class="px-4 py-3 rounded-lg hover:bg-slate-800">👤 Профиль</NuxtLink>
          <div class="my-3 border-t border-slate-700"></div>
          <NuxtLink to="/" class="px-4 py-3 rounded-lg hover:bg-slate-800">🏠 Сайт-главная</NuxtLink>
          <NuxtLink to="/faq" class="px-4 py-3 rounded-lg hover:bg-slate-800">❓ FAQ</NuxtLink>
          <NuxtLink to="/help" class="px-4 py-3 rounded-lg hover:bg-slate-800">🆘 Помощь</NuxtLink>
          <NuxtLink to="/articles" class="px-4 py-3 rounded-lg hover:bg-slate-800">📰 Статьи</NuxtLink>
        </nav>
        <div class="mt-auto pt-6 border-t border-slate-700">
          <p class="font-semibold">{{ user?.name }}</p>
          <p class="text-xs text-slate-400 mb-3">{{ roleNames[user?.role] || '' }}</p>
          <button @click="logout" data-testid="logout" class="w-full bg-red-600/20 text-red-400 px-4 py-2 rounded-lg hover:bg-red-600/30 transition">🚪 Выйти</button>
        </div>
      </aside>
      <main class="flex-1 md:ml-64 p-4 md:p-8"><slot /></main>
    </div>
  </div>
</template>
