import { requireUser } from '../../utils/auth'
import { customerSchema } from '../../../shared/utils/schemas'
import { createCustomer } from '../../services/customers.service'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event, ['client'])
  const parsed = customerSchema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ statusCode: 422, message: 'Имя и возраст обязательны' })
  return createCustomer(u, parsed.data)
})
