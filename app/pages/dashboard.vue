<script setup>
definePageMeta({ layout: 'default' })
const { requests } = useRequests()

const stats = computed(() => {
  const total = requests.value.length
  const approved = requests.value.filter(r => r.status === 'approved').length
  const rejected = requests.value.filter(r => r.status === 'rejected').length
  const inProgress = requests.value.filter(r => r.status === 'in_progress').length
  const newReq = requests.value.filter(r => r.status === 'new').length
  return { total, approved, rejected, inProgress, newReq }
})
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold text-slate-800 mb-2">Дашборд</h1>
    <p class="text-slate-500 mb-8">Обзор активности и статистика заявок</p>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
        <div class="text-slate-500 text-sm mb-1">Всего заявок</div>
        <div class="text-3xl font-bold text-slate-800">{{ stats.total }}</div>
      </div>
      <div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-yellow-500">
        <div class="text-slate-500 text-sm mb-1">На рассмотрении</div>
        <div class="text-3xl font-bold text-slate-800">{{ stats.inProgress }}</div>
      </div>
      <div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
        <div class="text-slate-500 text-sm mb-1">Одобрено</div>
        <div class="text-3xl font-bold text-slate-800">{{ stats.approved }}</div>
      </div>
      <div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-red-500">
        <div class="text-slate-500 text-sm mb-1">Отклонено</div>
        <div class="text-3xl font-bold text-slate-800">{{ stats.rejected }}</div>
      </div>
    </div>

    <div class="bg-white p-6 rounded-xl shadow-sm">
      <h2 class="text-xl font-bold text-slate-800 mb-4">Последние заявки</h2>
      <div class="space-y-3">
        <NuxtLink v-for="req in requests.slice(0, 5)" :key="req.id" :to="'/requests/' + req.id" 
          class="flex justify-between items-center p-3 rounded-lg hover:bg-slate-50 transition">
          <div>
            <div class="font-semibold text-slate-800">{{ req.circleName }}</div>
            <div class="text-sm text-slate-500">{{ req.childName }} · {{ req.createdAt }}</div>
          </div>
          <StatusBadge :status="req.status" />
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
