import { useState } from 'react'
import { Link as RouterLink } from 'react-router'
import AuthStatusLayout from '../features/auth/layouts/AuthStatusLayout.jsx'
import { hasSession } from '../shared/api/index.js'
import { useTranslation } from '../shared/i18n/useTranslation.js'
import Link from '../shared/ui/Link/Link.jsx'
import authStatusStyles from '../features/auth/authStatus.module.css'
import { ROUTES } from './routes.constants.js'

const NotFoundPage = () => {
  const { t } = useTranslation('app')
  const [isSignedIn] = useState(hasSession)

  return (
    <AuthStatusLayout>
      <div className={authStatusStyles.text}>
        <h1>{t('routeError.notFoundTitle')}</h1>
        <p className={authStatusStyles.body}>{t('routeError.notFoundText')}</p>
      </div>
      {isSignedIn ? (
        <Link as={RouterLink} to={ROUTES.calendars}>{t('notFound.backToCalendars')}</Link>
      ) : (
        <Link as={RouterLink} to={ROUTES.login}>{t('notFound.backToLogin')}</Link>
      )}
    </AuthStatusLayout>
  )
}

export default NotFoundPage
