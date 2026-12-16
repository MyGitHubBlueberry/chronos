import { useRef } from 'react'
import { Link as RouterLink, useFetcher, useSearchParams } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { useFocusInvalidField } from '../../../shared/forms/index.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import SurfaceCard from '../../../shared/ui/SurfaceCard/SurfaceCard.jsx'
import { MailBadgeIcon, ICON_SIZES, ICON_STROKE_WIDTHS } from '../../../shared/ui/icons/index.js'
import DevLinkReveal from '../../../dev/DevLinkReveal.jsx'
import { DEV_LINK_PARAM, EMAIL_FIELD } from '../auth.constants.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'
import styles from '../authStatus.module.css'

const ForgotPasswordSentPage = () => {
  const { t } = useTranslation('auth')
  const [searchParams] = useSearchParams()
  const fetcher = useFetcher()
  const formRef = useRef(null)
  const submitRef = useRef(null)

  const email = searchParams.get(EMAIL_FIELD) ?? ''
  const isSubmitting = fetcher.state === 'submitting'
  const errorKey = fetcher.data?.formError ?? fetcher.data?.fieldErrors?.[EMAIL_FIELD]
  const errorMessage = errorKey && t(`errors.${errorKey}`, { defaultValue: t('errors.unknown') })
  const devLink = import.meta.env.DEV ? searchParams.get(DEV_LINK_PARAM) : null

  useFocusInvalidField(formRef, submitRef, [], fetcher.data)

  return (
    <AuthStatusLayout
      icon={<MailBadgeIcon size={ICON_SIZES.hero} strokeWidth={ICON_STROKE_WIDTHS.hero} />}
      footer={t('status.spamTip')}
    >
      <div className={styles.text}>
        <h1>
          {t('status.forgotPasswordSent.title')} <strong>{email}</strong>
        </h1>
      </div>
      <SurfaceCard>{t('status.forgotPasswordSent.hint')}</SurfaceCard>
      {devLink && <DevLinkReveal url={devLink} label="Dev: skip waiting for the password reset email, use this link instead" />}
      <fetcher.Form
        ref={formRef}
        method="post"
        action={ROUTES.forgotPassword}
        className={styles.form}
        aria-busy={isSubmitting || undefined}
      >
        <input type="hidden" name={EMAIL_FIELD} value={email} />
        <FormError className={styles.formError}>{errorMessage}</FormError>
        <div className={styles.actions}>
          <Button ref={submitRef} type="submit" variant="default" disabled={isSubmitting}>
            {isSubmitting ? t('status.forgotPasswordSent.resending') : t('status.forgotPasswordSent.resend')}
          </Button>
          <Button as={RouterLink} to={ROUTES.login}>
            {t('status.forgotPasswordSent.login')}
          </Button>
        </div>
      </fetcher.Form>
    </AuthStatusLayout>
  )
}

export default ForgotPasswordSentPage
