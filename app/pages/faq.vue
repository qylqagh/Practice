<script setup lang="ts">
import FaqAccordion from '~/components/public/FaqAccordion.vue'
import { FAQ } from '../../shared/content/articles'
definePageMeta({ layout: 'public' })
usePageSeo({ title: 'FAQ — частые вопросы о записи на кружки | Интегратор детских кружков', description: 'Ответы на частые вопросы: регистрация, добавление ребёнка, статусы заявок, роли и безопасность.', path: '/faq' })
</script>
<template>
  <div class="max-w-3xl mx-auto px-4 py-16">
    <h1 class="text-4xl font-bold text-slate-800 mb-4">Частые вопросы</h1>
    <p class="text-slate-500 mb-10">Всё о записи, статусах и доступе. Не нашли ответ? Загляните в <NuxtLink to="/help" class="text-blue-600 hover:underline">центр помощи</NuxtLink>.</p>
    <FaqAccordion :items="FAQ" />
  </div>
</template>
