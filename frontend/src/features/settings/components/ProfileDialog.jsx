import { useId, useRef } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import { LOGIN_MAX_LENGTH, LOGIN_MIN_LENGTH } from '../../auth/auth.constants.js'
import { useSettingsForm } from '../hooks/useSettingsForm.js'
import { useUpdateProfile } from '../mutations/useUpdateProfile.js'
import { PROFILE_FIELDS, PROFILE_FIELD_ORDER } from '../settings.constants.js'
import { profileSchema } from '../settings.schemas.js'
import { toProfileChanges } from '../toProfileChanges.js'
import styles from './SettingsDialogForm.module.css'

const ProfileDialog = ({ open, user, onClose }) => {
  const { t } = useTranslation('settings')
  const formId = useId()
  const nameRef = useRef(null)
  const updateProfile = useUpdateProfile()
  const { formRef, submitRef, result, validate, showError } = useSettingsForm({ fields: PROFILE_FIELD_ORDER })

  const fieldError = (field) => {
    const key = result?.fieldErrors?.[field]

    return key && t(`errors.${key}`, { min: LOGIN_MIN_LENGTH, max: LOGIN_MAX_LENGTH })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (updateProfile.isPending) return

    const changes = toProfileChanges(Object.fromEntries(new FormData(event.currentTarget)), user)
    const values = validate(profileSchema, changes)

    if (!values) return

    if (Object.keys(values).length === 0) {
      onClose()
      return
    }

    updateProfile.mutate(values, { onSuccess: onClose, onError: showError })
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('editProfile.title')}
      closeLabel={t('close')}
      dismissible={!updateProfile.isPending}
      initialFocusRef={nameRef}
      actions={
        <>
          <Button variant="default" disabled={updateProfile.isPending} onClick={onClose}>
            {t('cancel')}
          </Button>
          <Button ref={submitRef} type="submit" form={formId} aria-busy={updateProfile.isPending || undefined}>
            {updateProfile.isPending ? t('editProfile.saving') : t('editProfile.save')}
          </Button>
        </>
      }
    >
      <form id={formId} ref={formRef} noValidate className={styles.form} onSubmit={handleSubmit}>
        <Input
          ref={nameRef}
          label={t('editProfile.displayNameLabel')}
          name={PROFILE_FIELDS.displayName}
          defaultValue={user.display_name}
          autoComplete="nickname"
          required
          error={fieldError(PROFILE_FIELDS.displayName)}
        />
        <Input
          label={t('editProfile.loginLabel')}
          name={PROFILE_FIELDS.login}
          defaultValue={user.login}
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          required
          maxLength={LOGIN_MAX_LENGTH}
          error={fieldError(PROFILE_FIELDS.login)}
        />
        <FormError>{result?.formError && t(`errors.${result.formError}`)}</FormError>
      </form>
    </Dialog>
  )
}

export default ProfileDialog
