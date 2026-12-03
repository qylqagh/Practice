import { requireUser } from '../../utils/auth'
import { getAttachment } from '../../services/attachments.service'
export default defineEventHandler(async (event) => {
  const a = await getAttachment(await requireUser(event), getRouterParam(event, 'id')!)
  setHeader(event, 'content-type', a.mime)
  setHeader(event, 'content-disposition', 'inline; filename="' + encodeURIComponent(a.name) + '"')
  return a.data
})
