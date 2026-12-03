import { requireUser } from '../../utils/auth'
import { getRequest } from '../../services/requests.service'
export default defineEventHandler(async (event) => getRequest(await requireUser(event), getRouterParam(event, 'id')!))
