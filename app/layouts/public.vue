<script setup>
import PublicHeader from '~/components/public/PublicHeader.vue'
import PublicFooter from '~/components/public/PublicFooter.vue'
const hydrated = ref(false)
onMounted(() => { hydrated.value = true })
</script>
<template>
  <div class="min-h-screen flex flex-col bg-slate-50" :data-hydrated="hydrated">
    <PublicHeader />
    <main class="flex-1"><slot /></main>
    <PublicFooter />
  </div>
</template>
