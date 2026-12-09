import { Link as RouterLink } from 'react-router'
import AuthStatusLayout from '../features/auth/layouts/AuthStatusLayout.jsx'
import { useTranslation } from '../shared/i18n/useTranslation.js'
import Link from '../shared/ui/Link/Link.jsx'
import { ROUTES } from './routes.constants.js'

const NotFoundPage = () => {
  const { t } = useTranslation('app')

  return (
    <AuthStatusLayout>
      <h1>{t('notFound.title')}</h1>
      <Link as={RouterLink} to={ROUTES.login}>{t('notFound.backToLogin')}</Link>
    </AuthStatusLayout>
  )
}

export default NotFoundPage
