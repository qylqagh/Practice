import { requireUser } from '../../utils/auth'
import { listCustomers } from '../../services/customers.service'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event)
  if (u.role !== 'client') await requireUser(event, ['operator', 'admin'])
  return listCustomers(u)
})
