<script setup lang="ts">
const uiStore = useRequestUiStore()

const undo = async () => {
  if (!uiStore.lastChangedRequest || !uiStore.changeType) return
  
  // Откатываем изменение через API
  await $fetch('/api/requests/' + uiStore.lastChangedRequest.id, {
    method: 'PATCH',
    body: { [uiStore.changeType]: uiStore.previousValue }
  })
  
  // Обновляем данные на странице (простой способ - перезагрузить)
  // В реальном приложении мы бы обновили кеш useFetch
  window.location.reload()
  
  uiStore.clearLastChange()
}

const dismiss = () => {
  uiStore.clearLastChange()
}
</script>

<template>
  <Teleport to="body">
    <Transition enter-active-class="transition ease-out duration-300" enter-from-class="translate-y-full opacity-0" enter-to-class="translate-y-0 opacity-100" leave-active-class="transition ease-in duration-200" leave-from-class="opacity-100" leave-to-class="opacity-0">
      <div v-if="uiStore.lastChangedRequest" class="fixed bottom-6 right-6 bg-slate-800 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 z-50">
        <div>
          <p class="font-semibold">Изменение применено</p>
          <p class="text-sm text-slate-300">Изменен {{ uiStore.changeType === 'status' ? 'статус' : 'приоритет' }} заявки</p>
        </div>
        <button @click="undo" class="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-semibold transition">↶ Отменить</button>
        <button @click="dismiss" class="text-slate-400 hover:text-white">✕</button>
      </div>
    </Transition>
  </Teleport>
</template>
