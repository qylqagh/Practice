import { logout } from '../../services/auth.service'
export default defineEventHandler((event) => logout(event))
