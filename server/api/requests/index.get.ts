import { requireUser } from '../../utils/auth'
import { listRequests } from '../../services/requests.service'
export default defineEventHandler(async (event) => listRequests(await requireUser(event), getQuery(event)))
