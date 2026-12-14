<script setup>
const { user } = useSession()
const sections = [
  { to: '/', label: 'Главная', icon: '🏠' },
  { to: '/faq', label: 'FAQ', icon: '❓' },
  { to: '/help', label: 'Помощь', icon: '🆘' },
  { to: '/articles', label: 'Статьи', icon: '📰' },
]
</script>
<template>
  <footer class="bg-slate-900 text-slate-400">
    <div class="h-px bg-gradient-to-r from-blue-600/70 via-violet-600/50 to-transparent"></div>
    <div class="w-full px-6 lg:px-12 py-12 flex flex-col md:flex-row md:items-start md:justify-between gap-10">
      <div class="md:w-72">
        <NuxtLink to="/" class="inline-flex items-center gap-2 text-white font-bold text-lg mb-3">🎯 Интегратор детских кружков</NuxtLink>
        <p class="text-sm leading-relaxed">Система записи детей на кружки: заявка, статус и ответ руководителя — в одном месте, без звонков и очередей.</p>
        <div class="flex flex-wrap gap-2 mt-5">
          <span class="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full">заявки 24/7</span>
          <span class="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full">статусы онлайн</span>
          <span class="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full">ответ руководителя</span>
        </div>
      </div>
      <div class="md:w-72">
        <p class="text-white font-semibold text-xs uppercase tracking-widest mb-4">О проекте</p>
        <p class="text-sm leading-relaxed">Учебный проект: веб-приложение полного цикла с ролями и правами доступа.</p>
        <p class="text-sm leading-relaxed mt-3">Родители подают заявки, операторы обрабатывают, руководители кружков подтверждают места.</p>
      </div>
      <div>
        <p class="text-white font-semibold text-xs uppercase tracking-widest mb-4">Разделы</p>
        <ul class="space-y-2 text-sm">
          <li v-for="s in sections" :key="s.to"><NuxtLink :to="s.to" class="inline-flex items-center gap-2 hover:text-white transition">{{ s.icon }} {{ s.label }}</NuxtLink></li>
        </ul>
      </div>
      <div>
        <p class="text-white font-semibold text-xs uppercase tracking-widest mb-4">Кабинет</p>
        <ul class="space-y-2 text-sm">
          <li v-if="user"><NuxtLink to="/dashboard" class="hover:text-white transition">📊 Мой кабинет</NuxtLink></li>
          <li v-else><NuxtLink to="/login" class="hover:text-white transition">🔑 Войти</NuxtLink></li>
          <li v-if="user"><NuxtLink to="/profile" class="hover:text-white transition">👤 Профиль</NuxtLink></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-slate-800">
      <div class="w-full px-6 lg:px-12 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <span>© 2026 Интегратор детских кружков. Все права защищены.</span>
        <span>Сделано с заботой о детях и родителях 💙</span>
      </div>
    </div>
  </footer>
</template>
