import { requireUser } from '../../utils/auth'
import { createRequestSchema } from '../../../shared/utils/schemas'
import { createRequest } from '../../services/requests.service'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event, ['client'])
  const parsed = createRequestSchema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ statusCode: 422, message: 'Проверьте поля заявки' })
  return createRequest(u, parsed.data)
})
