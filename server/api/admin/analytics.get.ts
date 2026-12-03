import { requireUser } from '../../utils/auth'
import { getAnalytics } from '../../services/analytics.service'
export default defineEventHandler(async (event) => { await requireUser(event, ['admin']); return getAnalytics() })
