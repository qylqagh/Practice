<script setup lang="ts">
const props = defineProps<{ items: { q: string; a: string }[] }>()
const open = ref<number | null>(null)
const toggle = (i: number) => { open.value = open.value === i ? null : i }
</script>
<template>
  <div class="space-y-3">
    <div v-for="(item, i) in props.items" :key="i" class="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <button @click="toggle(i)" class="w-full flex justify-between items-center p-4 text-left font-semibold text-slate-800 hover:bg-slate-50">
        <span>{{ item.q }}</span><span class="text-blue-600">{{ open === i ? '−' : '+' }}</span>
      </button>
      <div v-show="open === i" class="px-4 pb-4 text-slate-600 text-sm">{{ item.a }}</div>
    </div>
  </div>
</template>
