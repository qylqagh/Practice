import { getSessionUser } from '../utils/auth'
export default defineEventHandler(async (event) => {
  if (getRequestURL(event).pathname.startsWith('/api')) event.context.user = await getSessionUser(event)
})
