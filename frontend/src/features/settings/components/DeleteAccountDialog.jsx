import { useId, useRef } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import { DIALOG_SIZES } from '../../../shared/ui/Dialog/Dialog.constants.js'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import { useSettingsForm } from '../hooks/useSettingsForm.js'
import { useDeleteAccount } from '../mutations/useDeleteAccount.js'
import { DELETE_ACCOUNT_FIELDS, DELETE_ACCOUNT_FIELD_ORDER } from '../settings.constants.js'
import { deleteAccountSchema } from '../settings.schemas.js'
import UsernameHint from './UsernameHint.jsx'
import styles from './SettingsDialogForm.module.css'

const DeleteAccountDialog = ({ open, login, onClose }) => {
  const { t } = useTranslation('settings')
  const formId = useId()
  const passwordRef = useRef(null)
  const deleteAccount = useDeleteAccount()
  const isPending = deleteAccount.isPending || deleteAccount.isSuccess
  const { formRef, submitRef, result, validate, showError } = useSettingsForm({
    fields: DELETE_ACCOUNT_FIELD_ORDER,
    passwordField: DELETE_ACCOUNT_FIELDS.password,
  })
  const passwordErrorKey = result?.fieldErrors?.[DELETE_ACCOUNT_FIELDS.password]

  const handleSubmit = (event) => {
    event.preventDefault()

    if (isPending) return

    const values = validate(deleteAccountSchema, Object.fromEntries(new FormData(event.currentTarget)))

    if (values) deleteAccount.mutate(values, { onError: showError })
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('deleteAccount.title')}
      description={t('deleteAccount.description')}
      closeLabel={t('close')}
      dismissible={!isPending}
      size={DIALOG_SIZES.sm}
      initialFocusRef={passwordRef}
      actions={
        <>
          <Button variant="default" disabled={isPending} onClick={onClose}>
            {t('cancel')}
          </Button>
          <Button ref={submitRef} type="submit" form={formId} variant="destructive" aria-busy={isPending || undefined}>
            {isPending ? t('deleteAccount.deleting') : t('deleteAccount.confirm')}
          </Button>
        </>
      }
    >
      <form id={formId} ref={formRef} noValidate className={styles.form} onSubmit={handleSubmit}>
        <UsernameHint login={login} />
        <Input
          ref={passwordRef}
          label={t('deleteAccount.passwordLabel')}
          name={DELETE_ACCOUNT_FIELDS.password}
          type="password"
          autoComplete="current-password"
          required
          readOnly={isPending}
          error={passwordErrorKey && t(`errors.${passwordErrorKey}`)}
          showPasswordLabel={t('showPassword')}
          hidePasswordLabel={t('hidePassword')}
        />
        <FormError>{result?.formError && t(`errors.${result.formError}`)}</FormError>
      </form>
    </Dialog>
  )
}

export default DeleteAccountDialog
