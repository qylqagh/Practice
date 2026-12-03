import { requireUser } from '../../utils/auth'
import { patchRequestSchema } from '../../../shared/utils/schemas'
import { patchRequest } from '../../services/requests.service'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event)
  const parsed = patchRequestSchema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ statusCode: 422, message: 'Неверные данные' })
  return patchRequest(u, getRouterParam(event, 'id')!, parsed.data)
})
