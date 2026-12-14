<script setup lang="ts">
import { HELP_TOPICS } from '../../shared/content/articles'
definePageMeta({ layout: 'public' })
usePageSeo({ title: 'Центр помощи — инструкции и справка | Интегратор детских кружков', description: 'Центр помощи Интегратор детских кружков: выбор кружка, подача заявки, статусы, роли, документы и частые ошибки.', path: '/help' })
</script>
<template>
  <div class="max-w-6xl mx-auto px-4 py-16">
    <h1 class="text-4xl font-bold text-slate-800 mb-4">Центр помощи</h1>
    <p class="text-slate-500 mb-10">Выберите тему — каждая ведёт на подробную статью.</p>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <NuxtLink v-for="t in HELP_TOPICS" :key="t.slug" :to="'/articles/' + t.slug" class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-400 transition">
        <div class="text-3xl mb-3">{{ t.icon }}</div><h2 class="font-bold text-slate-800 mb-2">{{ t.title }}</h2><p class="text-sm text-slate-500">{{ t.desc }}</p>
      </NuxtLink>
    </div>
  </div>
</template>
