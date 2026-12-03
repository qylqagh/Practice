import { requireUser } from '../../utils/auth'
import { getSlaSettings } from '../../services/sla.service'
export default defineEventHandler(async (event) => { await requireUser(event, ['admin']); return getSlaSettings() })
