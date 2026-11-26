import { mockRequests } from '../../../app/server/utils/db'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')
  const request = mockRequests.find(r => r.id === id)
  if (!request) throw createError({ statusCode: 404, message: 'Заявка не найдена' })
  return request
})