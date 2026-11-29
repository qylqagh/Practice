<script setup lang="ts">
import type { Article } from '../../../shared/content/articles'
defineProps<{ article: Article }>()
</script>
<template>
  <NuxtLink :to="'/articles/' + article.slug" class="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200 transition flex flex-col">
    <img :src="article.cover" :alt="article.title" width="640" height="360" loading="lazy" decoding="async" class="w-full h-36 object-cover bg-slate-100">
    <div class="p-5 flex flex-col gap-2 flex-1">
      <span class="text-xs font-semibold text-blue-600">{{ article.category }}</span>
      <h3 class="font-bold text-slate-800 group-hover:text-blue-600 transition">{{ article.title }}</h3>
      <p class="text-sm text-slate-500 line-clamp-2">{{ article.description }}</p>
      <span class="mt-auto text-xs text-slate-400">{{ article.readMinutes }} мин · {{ article.date }}</span>
    </div>
  </NuxtLink>
</template>
