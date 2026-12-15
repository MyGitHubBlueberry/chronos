import { redirect } from 'react-router'
import { hasSession } from '../../shared/api/index.js'
import { ROUTES } from '../routes.constants.js'

export const rootRedirectLoader = () => redirect(hasSession() ? ROUTES.calendars : ROUTES.login)
