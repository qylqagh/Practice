<script setup>
const route = useRoute()
</script>

<template>
  <div class="min-h-screen bg-slate-50 flex flex-col">
    <header class="bg-white shadow-sm p-4 flex justify-between items-center">
      <NuxtLink to="/" class="text-xl font-bold text-slate-800 flex items-center gap-2 hover:opacity-80 transition">
        🎯 Интегратор кружков
      </NuxtLink>
      <!-- Кнопка "На главную" — только на странице login -->
      <NuxtLink v-if="route.path !== '/'" to="/" class="text-slate-500 hover:text-blue-600 transition flex items-center gap-1">
        ← На главную
      </NuxtLink>
    </header>
    <main class="flex-1 flex items-center justify-center p-8">
      <slot />
    </main>
  </div>
</template>
