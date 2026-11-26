import { mockRequests } from '../../../../app/server/utils/db'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const body = await readBody(event)
  const request = mockRequests.find(r => r.id === id)

  if (!request) throw createError({ statusCode: 404, message: 'Заявка не найдена' })
  if (!body.text) throw createError({ statusCode: 400, message: 'Текст комментария обязателен' })

  const newComment = {
    id: Date.now().toString(),
    author: body.author || 'Родитель',
    text: body.text,
    date: new Date().toISOString().split('T')[0]
  }

  request.comments.push(newComment)
  return newComment
})