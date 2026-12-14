<script setup lang="ts">
import ArticleCard from '~/components/public/ArticleCard.vue'
import { ARTICLES } from '../../shared/content/articles'
definePageMeta({ layout: 'public' })
const { user } = useSession()
usePageSeo({ title: 'Интегратор детских кружков — запись детей на кружки онлайн', description: 'Подавайте заявки на кружки, отслеживайте статусы и получайте решения в одном месте. Прозрачные роли и безопасный доступ.', path: '/' })
const features = [
  { icon: '📝', title: 'Заявка за минуту', desc: 'Имя ребёнка, кружок и направление — без бумаг и очередей.' },
  { icon: '🔄', title: 'Видно каждый шаг', desc: 'Заявка проходит путь от «Новая» до «Одобрена» — вы всегда знаете, что с ней.' },
  { icon: '👥', title: 'Каждый видит своё', desc: 'Родители — свои заявки, руководители кружков — свои группы, операторы — обработку.' },
  { icon: '🛡️', title: 'Данные под защитой', desc: 'Чужие заявки и личные данные недоступны посторонним.' },
]
const steps = [ { n: 1, t: 'Добавьте ребёнка', d: 'Укажите имя и возраст в профиле.' }, { n: 2, t: 'Выберите кружок', d: 'Название и направление — пара полей.' }, { n: 3, t: 'Получите ответ', d: 'Руководитель подтвердит место или объяснит отказ.' } ]
const latest = ARTICLES.slice(0, 3)
</script>
<template>
  <div>
    <section class="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <div class="absolute inset-0 opacity-30" style="background-image: radial-gradient(circle at 20% 20%, #3b82f6 0, transparent 40%), radial-gradient(circle at 80% 60%, #8b5cf6 0, transparent 40%)"></div>
      <div class="relative w-full px-6 py-24 text-center">
        <h1 class="text-4xl md:text-6xl font-bold mb-6 mx-auto max-w-4xl">Запись детей на кружки — <span class="text-blue-400">просто и прозрачно</span></h1>
        <p class="text-lg text-slate-300 max-w-2xl mx-auto mb-10">Подавайте заявки, отслеживайте статусы и получайте решения руководителей кружков в одном месте.</p>
        <div class="flex flex-wrap justify-center gap-4">
          <NuxtLink v-if="user" to="/dashboard" class="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-semibold text-lg transition shadow-lg shadow-blue-600/30">Перейти в кабинет →</NuxtLink>
          <NuxtLink v-else to="/login" class="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-semibold text-lg transition shadow-lg shadow-blue-600/30">Войти в систему</NuxtLink>
          <NuxtLink to="/articles" class="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg transition hover:bg-white hover:text-blue-700">Читать статьи</NuxtLink>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto">
          <div><div class="text-3xl font-bold">16+</div><div class="text-slate-400 text-sm">кружков</div></div>
          <div><div class="text-3xl font-bold">6</div><div class="text-slate-400 text-sm">статей-инструкций</div></div>
          <div><div class="text-3xl font-bold">24/7</div><div class="text-slate-400 text-sm">подача заявок</div></div>
          <div><div class="text-3xl font-bold">100%</div><div class="text-slate-400 text-sm">статусы онлайн</div></div>
        </div>
      </div>
    </section>
    <section class="border-t border-slate-200 bg-slate-50">
      <div class="max-w-6xl mx-auto px-4 py-20">
        <h2 class="text-3xl font-bold text-slate-800 text-center mb-12">Почему Интегратор детских кружков</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="f in features" :key="f.title" class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition text-center">
            <div class="text-4xl mb-4">{{ f.icon }}</div><h3 class="font-bold text-slate-800 mb-2">{{ f.title }}</h3><p class="text-sm text-slate-500">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>
    <section class="bg-white border-y border-slate-200">
      <div class="max-w-6xl mx-auto px-4 py-20">
        <h2 class="text-3xl font-bold text-slate-800 text-center mb-12">Как это работает</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="s in steps" :key="s.n" class="text-center">
            <div class="w-12 h-12 mx-auto rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold mb-4">{{ s.n }}</div>
            <h3 class="font-bold text-slate-800 mb-2">{{ s.t }}</h3><p class="text-sm text-slate-500">{{ s.d }}</p>
          </div>
        </div>
      </div>
    </section>
    <section class="bg-slate-50">
      <div class="max-w-6xl mx-auto px-4 py-20">
        <div class="flex justify-between items-center mb-8"><h2 class="text-3xl font-bold text-slate-800">Полезные статьи</h2><NuxtLink to="/articles" class="text-blue-600 font-semibold hover:underline">Все статьи →</NuxtLink></div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6"><ArticleCard v-for="a in latest" :key="a.slug" :article="a" /></div>
      </div>
    </section>
  </div>
</template>
