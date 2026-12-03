import { requireUser } from '../../utils/auth'
import { deleteAttachment } from '../../services/attachments.service'
export default defineEventHandler(async (event) => deleteAttachment(await requireUser(event), getRouterParam(event, 'id')!))
