<script setup>
definePageMeta({ layout: 'public' })
</script>

<template>
  <div class="max-w-4xl text-center">
    <div class="mb-6 text-6xl">🎯</div>
    <h1 class="text-5xl font-bold text-slate-800 mb-6">Интегратор детских кружков</h1>
    <p class="text-xl text-slate-600 mb-8 leading-relaxed">
      Сервис для помощи родителям в поиске и записи детей в кружки по интересам. 
      Спорт, искусство, наука, языки — всё в одном месте.
    </p>
    
    <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
      <NuxtLink to="/requests" class="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition shadow-lg hover:shadow-xl">
        Смотреть кружки
      </NuxtLink>
      <NuxtLink to="/login" class="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition">
        Войти в систему
      </NuxtLink>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
      <div class="bg-white p-6 rounded-xl shadow-sm">
        <div class="text-4xl mb-3">🔍</div>
        <h3 class="font-bold text-slate-800 mb-2">Удобный поиск</h3>
        <p class="text-slate-600 text-sm">По местоположению, возрасту, интересам и расписанию</p>
      </div>
      <div class="bg-white p-6 rounded-xl shadow-sm">
        <div class="text-4xl mb-3">📝</div>
        <h3 class="font-bold text-slate-800 mb-2">Запись онлайн</h3>
        <p class="text-slate-600 text-sm">Подайте заявку не выходя из дома за пару кликов</p>
      </div>
      <div class="bg-white p-6 rounded-xl shadow-sm">
        <div class="text-4xl mb-3">⭐</div>
        <h3 class="font-bold text-slate-800 mb-2">Отзывы и рейтинги</h3>
        <p class="text-slate-600 text-sm">Актуальная информация от других родителей</p>
      </div>
    </div>
  </div>
</template>
