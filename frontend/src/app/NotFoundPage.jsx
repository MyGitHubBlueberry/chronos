import { useTranslation } from '../shared/i18n/useTranslation.js'

const NotFoundPage = () => {
  const { t } = useTranslation('app')

  return (
    <main>
      <h1>{t('notFound.title')}</h1>
    </main>
  )
}

export default NotFoundPage
