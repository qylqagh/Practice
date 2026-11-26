import { mockRequests } from '../../../app/server/utils/db'

// Правила перехода статусов (конечный автомат)
const allowedTransitions: Record<string, string[]> = {
  new: ['in_progress'],
  in_progress: ['approved', 'rejected'],
  approved: [], // финальный статус
  rejected: [], // финальный статус
}

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const body = await readBody(event)
  const request = mockRequests.find(r => r.id === id)

  if (!request) throw createError({ statusCode: 404, message: 'Заявка не найдена' })

  // Проверка перехода статуса
  if (body.status !== undefined && body.status !== request.status) {
    const allowed = allowedTransitions[request.status] || []
    if (!allowed.includes(body.status)) {
      throw createError({
        statusCode: 409,
        message: `Нельзя изменить статус "${getStatusName(request.status)}" на "${getStatusName(body.status)}"`
      })
    }
  }

  if (body.status !== undefined) request.status = body.status
  if (body.priority !== undefined) request.priority = body.priority
  if (body.assignee !== undefined) request.assignee = body.assignee

  return request
})

function getStatusName(status: string): string {
  const names: Record<string, string> = {
    new: 'Новая',
    in_progress: 'На рассмотрении',
    approved: 'Одобрена',
    rejected: 'Отклонена'
  }
  return names[status] || status
}