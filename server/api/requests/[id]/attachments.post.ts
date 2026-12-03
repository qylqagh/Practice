import { requireUser } from '../../../utils/auth'
import { addAttachment } from '../../../services/attachments.service'
export default defineEventHandler(async (event) => {
  const u = await requireUser(event)
  const b = await readBody(event)
  return addAttachment(u, getRouterParam(event, 'id')!, { name: String(b?.name || ''), mime: String(b?.mime || ''), size: Number(b?.size || 0), data: String(b?.data || '') })
})
