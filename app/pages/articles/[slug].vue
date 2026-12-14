<script setup lang="ts">
import type { Article } from '../../../shared/content/articles'
definePageMeta({ layout: 'public' })
const route = useRoute()
const { data: article, error } = await useFetch<Article>('/api/articles/' + route.params.slug)
if (error.value || !article.value) throw createError({ statusCode: 404, statusMessage: 'Статья не найдена', fatal: true })
usePageSeo({ title: article.value.title + ' | Интегратор детских кружков', description: article.value.description, path: '/articles/' + article.value.slug, type: 'article', image: useRequestURL().origin + article.value.cover })
</script>
<template>
  <article v-if="article" class="max-w-3xl mx-auto px-4 py-16">
    <NuxtLink to="/articles" class="text-blue-600 hover:underline mb-6 inline-block">← Все статьи</NuxtLink>
    <span class="block text-xs font-semibold text-blue-600 mb-2">{{ article.category }}</span>
    <h1 class="text-4xl font-bold text-slate-800 mb-4">{{ article.title }}</h1>
    <p class="text-slate-500 mb-6">{{ article.description }}</p>
    <img :src="article.cover" :alt="article.title" width="640" height="360" loading="lazy" decoding="async" class="w-full h-56 object-cover rounded-xl bg-slate-100 mb-8">
    <div class="text-xs text-slate-400 mb-8">{{ article.date }} · {{ article.readMinutes }} мин чтения</div>
    <section v-for="s in article.sections" :key="s.heading" class="mb-8">
      <h2 class="text-2xl font-bold text-slate-800 mb-3">{{ s.heading }}</h2>
      <p v-for="(p, i) in s.paragraphs" :key="i" class="text-slate-600 mb-3 leading-relaxed">{{ p }}</p>
    </section>
    <div class="flex flex-wrap gap-2 pt-6 border-t border-slate-200"><span v-for="t in article.tags" :key="t" class="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs">#{{ t }}</span></div>
  </article>
</template>
