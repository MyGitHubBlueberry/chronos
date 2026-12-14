import { useRef } from 'react'
import { Form, Link as RouterLink, useActionData, useNavigation } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { useFocusInvalidField } from '../../../shared/forms/index.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import SurfaceCard from '../../../shared/ui/SurfaceCard/SurfaceCard.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import { EMAIL_FIELD } from '../auth.constants.js'
import authStatusStyles from '../authStatus.module.css'
import styles from './ForgotPasswordForm.module.css'

const ForgotPasswordForm = () => {
  const { t } = useTranslation('auth')
  const actionData = useActionData()
  const navigation = useNavigation()
  const formRef = useRef(null)
  const submitRef = useRef(null)

  const isSubmitting = navigation.state === 'submitting'
  const fieldErrors = actionData?.fieldErrors ?? {}
  const formError = actionData?.formError && t(`errors.${actionData.formError}`, { defaultValue: t('errors.unknown') })

  useFocusInvalidField(formRef, submitRef, [EMAIL_FIELD], actionData)

  return (
    <Form ref={formRef} method="post" noValidate className={styles.form} aria-busy={isSubmitting || undefined}>
      <SurfaceCard
        extra={
          <Input
            label={t('status.forgotPassword.emailLabel')}
            name={EMAIL_FIELD}
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            defaultValue={actionData?.values?.email}
            error={fieldErrors.email && t(`errors.${fieldErrors.email}`, { defaultValue: t('errors.unknown') })}
          />
        }
      >
        {t('status.forgotPassword.hint')}
      </SurfaceCard>

      <FormError className={styles.formError}>{formError}</FormError>

      <div className={authStatusStyles.actions}>
        <Button ref={submitRef} type="submit" disabled={isSubmitting}>
          {isSubmitting ? t('status.forgotPassword.submitting') : t('status.forgotPassword.submit')}
        </Button>
        <Button as={RouterLink} to={ROUTES.login} variant="default">
          {t('status.forgotPassword.back')}
        </Button>
      </div>
    </Form>
  )
}

export default ForgotPasswordForm
