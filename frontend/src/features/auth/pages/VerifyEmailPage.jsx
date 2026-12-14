import { Form, Link as RouterLink, useSearchParams } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import SurfaceCard from '../../../shared/ui/SurfaceCard/SurfaceCard.jsx'
import { ShieldEnvelopeIcon, ICON_SIZES, ICON_STROKE_WIDTHS } from '../../../shared/ui/icons/index.js'
import { EMAIL_FIELD } from '../auth.constants.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'
import styles from '../authStatus.module.css'

const VerifyEmailPage = () => {
  const { t } = useTranslation('auth')
  const [searchParams] = useSearchParams()
  const email = searchParams.get(EMAIL_FIELD) ?? ''

  return (
    <AuthStatusLayout
      icon={<ShieldEnvelopeIcon size={ICON_SIZES.hero} strokeWidth={ICON_STROKE_WIDTHS.hero} />}
      footer={t('status.spamTip')}
    >
      <div className={styles.text}>
        <h1>{t('status.verifyEmail.title')}</h1>
        <h3>{t('status.verifyEmail.body')}</h3>
      </div>
      <SurfaceCard>{t('status.verifyEmail.hint')}</SurfaceCard>
      <Form method="post" className={styles.actions}>
        <input type="hidden" name={EMAIL_FIELD} value={email} />
        <Button type="submit" variant="default">
          {t('status.verifyEmail.resend')}
        </Button>
        <Button as={RouterLink} to={ROUTES.login}>
          {t('status.verifyEmail.login')}
        </Button>
      </Form>
    </AuthStatusLayout>
  )
}

export default VerifyEmailPage
