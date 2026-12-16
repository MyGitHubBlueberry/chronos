import { useRef } from 'react'
import { Form, Link as RouterLink, useActionData, useLocation, useNavigation, useSearchParams } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { useFocusInvalidField } from '../../../shared/forms/index.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import SurfaceCard from '../../../shared/ui/SurfaceCard/SurfaceCard.jsx'
import { ShieldEnvelopeIcon, ICON_SIZES, ICON_STROKE_WIDTHS } from '../../../shared/ui/icons/index.js'
import DevLinkReveal from '../../../dev/DevLinkReveal.jsx'
import { DEV_LINK_PARAM, EMAIL_FIELD, EMAIL_RESENT_PARAM, EMAIL_RESENT_VALUE } from '../auth.constants.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'
import { withRedirectTarget } from '../redirectTarget.js'
import styles from '../authStatus.module.css'

const VerifyEmailPage = () => {
  const { t } = useTranslation('auth')
  const [searchParams] = useSearchParams()
  const { search } = useLocation()
  const actionData = useActionData()
  const navigation = useNavigation()
  const formRef = useRef(null)
  const submitRef = useRef(null)

  const isSubmitting = navigation.state === 'submitting'
  const email = searchParams.get(EMAIL_FIELD) ?? ''
  const isResent = Boolean(email) && searchParams.get(EMAIL_RESENT_PARAM) === EMAIL_RESENT_VALUE
  const fieldErrors = actionData?.fieldErrors ?? {}
  const formError = actionData?.formError && t(`errors.${actionData.formError}`, { defaultValue: t('errors.unknown') })
  const needsEmailField = !email || Boolean(fieldErrors.email)
  const devLink = import.meta.env.DEV ? searchParams.get(DEV_LINK_PARAM) : null

  useFocusInvalidField(formRef, submitRef, [EMAIL_FIELD], actionData)

  return (
    <AuthStatusLayout
      icon={<ShieldEnvelopeIcon size={ICON_SIZES.hero} strokeWidth={ICON_STROKE_WIDTHS.hero} />}
      footer={t('status.spamTip')}
    >
      <div className={styles.text}>
        <h1>{t('status.verifyEmail.title')}</h1>
        <p className={styles.body}>{t('status.verifyEmail.body')}</p>
        {email && !isResent && !needsEmailField && (
          <p className={styles.hint}>
            {t('status.verifyEmail.inboxHint')} <strong>{isolate(email)}</strong>
          </p>
        )}
        {isResent && (
          <p role="status" className={styles.hint}>
            {t('status.verifyEmail.sent')} <strong>{isolate(email)}</strong>
          </p>
        )}
      </div>
      <SurfaceCard>{t('status.verifyEmail.hint')}</SurfaceCard>
      {devLink && <DevLinkReveal url={devLink} label="Dev: skip waiting for the confirmation email, use this link instead" />}
      <Form ref={formRef} method="post" noValidate className={styles.form} aria-busy={isSubmitting || undefined}>
        {needsEmailField ? (
          <Input
            label={t('status.verifyEmail.emailLabel')}
            name={EMAIL_FIELD}
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            defaultValue={email}
            error={fieldErrors.email && t(`errors.${fieldErrors.email}`, { defaultValue: t('errors.unknown') })}
          />
        ) : (
          <input type="hidden" name={EMAIL_FIELD} value={email} />
        )}
        <FormError className={styles.formError}>{formError}</FormError>
        <div className={styles.actions}>
          <Button ref={submitRef} type="submit" variant="default" disabled={isSubmitting}>
            {isSubmitting ? t('status.verifyEmail.resending') : t('status.verifyEmail.resend')}
          </Button>
          <Button as={RouterLink} to={withRedirectTarget(ROUTES.login, search)}>
            {t('status.verifyEmail.login')}
          </Button>
        </div>
      </Form>
    </AuthStatusLayout>
  )
}

export default VerifyEmailPage
