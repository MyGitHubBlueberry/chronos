import { useRef } from 'react'
import { Form, Link as RouterLink, useActionData, useNavigation } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { useFocusInvalidField } from '../../../shared/forms/index.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import Link from '../../../shared/ui/Link/Link.jsx'
import { LOGIN_FIELDS, LOGIN_MAX_LENGTH, LOGIN_MIN_LENGTH, PASSWORD_MIN_LENGTH } from '../auth.constants.js'
import { LOGIN_AUTOCOMPLETE } from './LoginForm.constants.js'
import styles from './LoginForm.module.css'

const LoginForm = () => {
  const { t } = useTranslation('auth')
  const actionData = useActionData()
  const navigation = useNavigation()
  const formRef = useRef(null)
  const submitRef = useRef(null)

  const isSubmitting = navigation.state === 'submitting'
  const fieldErrors = actionData?.fieldErrors ?? {}
  const formError = actionData?.formError && t(`errors.${actionData.formError}`, { defaultValue: t('errors.unknown') })

  useFocusInvalidField(formRef, submitRef, Object.values(LOGIN_FIELDS), actionData)

  return (
    <Form ref={formRef} method="post" replace noValidate className={styles.form} aria-busy={isSubmitting || undefined}>
      <div className={styles.fields}>
        <Input
          label={t('login.loginLabel')}
          name={LOGIN_FIELDS.login}
          type="text"
          autoComplete={LOGIN_AUTOCOMPLETE.login}
          autoCapitalize="none"
          spellCheck={false}
          required
          minLength={LOGIN_MIN_LENGTH}
          maxLength={LOGIN_MAX_LENGTH}
          defaultValue={actionData?.values?.login}
          error={fieldErrors.login && t(`errors.${fieldErrors.login}`, { min: LOGIN_MIN_LENGTH, max: LOGIN_MAX_LENGTH, defaultValue: t('errors.unknown') })}
        />
        <div className={styles.passwordGroup}>
          <Input
            label={t('login.passwordLabel')}
            name={LOGIN_FIELDS.password}
            type="password"
            autoComplete={LOGIN_AUTOCOMPLETE.password}
            required
            minLength={PASSWORD_MIN_LENGTH}
            error={fieldErrors.password && t(`errors.${fieldErrors.password}`, { min: PASSWORD_MIN_LENGTH, defaultValue: t('errors.unknown') })}
            showPasswordLabel={t('showPassword')}
            hidePasswordLabel={t('hidePassword')}
          />
          <Link as={RouterLink} to={ROUTES.forgotPassword} className={styles.forgot}>
            {t('login.forgotPassword')}
          </Link>
        </div>
      </div>

      <div className={styles.footer}>
        <FormError>{formError}</FormError>
        <Button ref={submitRef} type="submit" className={styles.submit} disabled={isSubmitting}>
          {isSubmitting ? t('login.submitting') : t('login.submit')}
        </Button>
      </div>
    </Form>
  )
}

export default LoginForm
