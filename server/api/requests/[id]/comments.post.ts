import { requireUser } from '../../../utils/auth'
import { commentSchema } from '../../../../shared/utils/schemas'
import { addComment } from '../../../services/comments.service'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event)
  const parsed = commentSchema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ statusCode: 422, message: 'Комментарий не может быть пустым' })
  return addComment(u, getRouterParam(event, 'id')!, parsed.data.text)
})
