import { Form } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'

const SettingsPage = () => {
  const { t } = useTranslation('settings')

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('comingSoon')}</p>
      <Form method="post" action={ROUTES.logout}>
        <Button type="submit" variant="default">{t('logout')}</Button>
      </Form>
    </>
  )
}

export default SettingsPage
