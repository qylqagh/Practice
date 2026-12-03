import { requireUser } from '../../utils/auth'
import { deleteRequest } from '../../services/requests.service'
export default defineEventHandler(async (event) => deleteRequest(await requireUser(event), getRouterParam(event, 'id')!))
