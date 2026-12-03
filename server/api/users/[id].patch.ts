import { requireUser } from '../../utils/auth'
import { patchUser } from '../../services/users.service'
export default defineEventHandler(async (event) => patchUser(await requireUser(event, ['admin']), getRouterParam(event, 'id')!, await readBody(event)))
