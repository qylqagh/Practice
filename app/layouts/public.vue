<script setup>
const hydrated = ref(false)
onMounted(() => { hydrated.value = true })
</script>
<template>
  <div class="min-h-screen bg-slate-100 flex items-center justify-center p-4" :data-hydrated="hydrated">
    <slot />
  </div>
</template>
