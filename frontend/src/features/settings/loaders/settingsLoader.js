import { getSessionUser } from '../../../shared/api/index.js'

export const settingsLoader = () => ({ user: getSessionUser() })
