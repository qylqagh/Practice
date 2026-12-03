import { requireUser } from '../../utils/auth'
import { listNotifications } from '../../services/notifications.service'
export default defineEventHandler(async (event) => listNotifications(await requireUser(event)))
