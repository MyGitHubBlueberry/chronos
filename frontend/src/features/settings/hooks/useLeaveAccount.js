import { useNavigate } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { clearLocalSession } from '../../auth/clearLocalSession.js'

export const useLeaveAccount = () => {
  const navigate = useNavigate()

  return () => {
    const cleared = clearLocalSession()

    navigate(ROUTES.login, { replace: true })

    return cleared
  }
}
