<script setup lang="ts">
definePageMeta({ layout: 'default', middleware: 'auth' })
const { data: settings, refresh } = await useFetch('/api/admin/sla')
const msg = ref('')
const save = async (priority: string, hours: number) => {
  msg.value = ''
  try { await $fetch('/api/admin/sla', { method: 'PUT', body: { priority, hours } }); await refresh(); msg.value = '✅ SLA сохранён' }
  catch (e: any) { msg.value = '⚠️ ' + (e.data?.message || 'Ошибка') }
}
</script>
<template>
  <div class="max-w-2xl">
    <h1 class="text-3xl font-bold text-slate-800 mb-2">SLA по приоритетам</h1>
    <p class="text-slate-500 mb-8">Срок реакции в часах от создания заявки. При приближении срока участники получают уведомление.</p>
    <p v-if="msg" class="mb-4 font-semibold" :class="msg.startsWith('✅') ? 'text-green-600' : 'text-red-600'">{{ msg }}</p>
    <div class="space-y-4">
      <div v-for="s in settings" :key="s.priority" class="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between gap-4">
        <div><p class="font-bold text-slate-800">{{ s.label }}</p><p class="text-xs text-slate-400 font-mono">{{ s.priority }}</p></div>
        <div class="flex items-center gap-2">
          <input type="number" min="1" max="720" :value="s.hours" data-testid="sla-hours" @change="save(s.priority, Number(($event.target as HTMLInputElement).value))" @keyup.enter="save(s.priority, Number(($event.target as HTMLInputElement).value))" class="w-24 border border-slate-300 rounded-lg px-3 py-2">
          <span class="text-sm text-slate-500">часов</span>
        </div>
      </div>
    </div>
  </div>
</template>
