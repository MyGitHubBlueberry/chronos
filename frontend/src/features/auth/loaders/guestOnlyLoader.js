import { redirect } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { hasSession } from '../../../shared/api/index.js'

export const guestOnlyLoader = () => (hasSession() ? redirect(ROUTES.calendars) : null)
