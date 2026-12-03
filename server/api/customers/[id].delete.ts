import { requireUser } from '../../utils/auth'
import { deleteCustomer } from '../../services/customers.service'
export default defineEventHandler(async (event) => deleteCustomer(await requireUser(event, ['client']), getRouterParam(event, 'id')!))
