import { listCategories } from '../../services/categories.service'
export default defineEventHandler(() => listCategories())
