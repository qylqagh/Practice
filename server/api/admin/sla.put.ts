import { requireUser } from '../../utils/auth'
import { setSlaHours } from '../../services/sla.service'
export default defineEventHandler(async (event) => {
  await requireUser(event, ['admin'])
  const b = await readBody(event)
  return setSlaHours(String(b?.priority || ''), Number(b?.hours))
})
