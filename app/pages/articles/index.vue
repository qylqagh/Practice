<script setup lang="ts">
import ArticleCard from '~/components/public/ArticleCard.vue'
import { ARTICLES } from '../../../shared/content/articles'
definePageMeta({ layout: 'public' })
usePageSeo({ title: 'Статьи о записи на кружки | Интегратор детских кружков', description: 'Полезные статьи: выбор кружка, подача заявки, статусы, роли, документы и частые ошибки.', path: '/articles' })
</script>
<template>
  <div class="max-w-6xl mx-auto px-4 py-16">
    <h1 class="text-4xl font-bold text-slate-800 mb-4">Статьи</h1>
    <p class="text-slate-500 mb-10">Руководства и справка по работе с Интегратор детских кружков.</p>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"><ArticleCard v-for="a in ARTICLES" :key="a.slug" :article="a" /></div>
  </div>
</template>
