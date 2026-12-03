import { requireUser } from '../../utils/auth'
import { listNotifications } from '../../services/notifications.service'
import { ensureSlaApproaching } from '../../services/sla.service'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event)
  try { await ensureSlaApproaching() } catch (e) { console.error('[sla]', e) }
  return listNotifications(u)
})
