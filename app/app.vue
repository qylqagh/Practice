<script setup>
const preferencesStore = usePreferencesStore()
onMounted(() => {
  preferencesStore.loadFromStorage()
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
    <UndoToast />
  </NuxtLayout>
</template>
