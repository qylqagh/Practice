import { requireUser } from '../../utils/auth'
import { listUsers } from '../../services/users.service'
export default defineEventHandler(async (event) => {
  const q = getQuery(event)
  if (q.forAssignee === 'true') await requireUser(event, ['operator', 'admin'])
  else await requireUser(event, ['admin'])
  return listUsers(q)
})
