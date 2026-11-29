<script setup>
const preferencesStore = usePreferencesStore()
onMounted(() => { preferencesStore.loadFromStorage() })
</script>
<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <UndoToast />
  </div>
</template>
