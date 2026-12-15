import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import { useSettingsForm } from '../hooks/useSettingsForm.js'
import { useUpdateProfile } from '../mutations/useUpdateProfile.js'
import { centerCheckedOption } from '../region/centerCheckedOption.js'
import { toCountryOptions } from '../region/countryOptions.js'
import { findRegionFocusTarget } from '../region/findRegionFocusTarget.js'
import { toTimeZoneOptions } from '../region/timeZoneOptions.js'
import { REGION_FIELDS, REGION_FIELD_ORDER } from '../settings.constants.js'
import { regionSchema } from '../settings.schemas.js'
import RegionOptionList from './RegionOptionList.jsx'
import styles from './SettingsDialogForm.module.css'

const RegionDialog = ({ open, timezone, countryCode, onClose }) => {
  const { t } = useTranslation('settings')
  const formId = useId()
  const timezoneListRef = useRef(null)
  const countryListRef = useRef(null)
  const updateProfile = useUpdateProfile()
  const [draft, setDraft] = useState({ [REGION_FIELDS.timezone]: timezone, [REGION_FIELDS.countryCode]: countryCode })
  const timeZoneOptions = useMemo(() => toTimeZoneOptions(timezone), [timezone])
  const countryOptions = useMemo(() => toCountryOptions(countryCode), [countryCode])
  const { formRef, submitRef, result, validate, showError } = useSettingsForm({
    fields: REGION_FIELD_ORDER,
    findField: findRegionFocusTarget,
  })
  const saved = { [REGION_FIELDS.timezone]: timezone, [REGION_FIELDS.countryCode]: countryCode }

  useEffect(() => {
    if (!open) return

    centerCheckedOption(timezoneListRef.current)
    centerCheckedOption(countryListRef.current)
  }, [open])

  const fieldError = (field) => result?.fieldErrors?.[field] && t(`errors.${result.fieldErrors[field]}`)

  const selectTimezone = (value) => setDraft((current) => ({ ...current, [REGION_FIELDS.timezone]: value }))

  const selectCountry = (value) => setDraft((current) => ({ ...current, [REGION_FIELDS.countryCode]: value }))

  const handleSubmit = (event) => {
    event.preventDefault()

    if (updateProfile.isPending) return

    const changes = Object.fromEntries(
      REGION_FIELD_ORDER.filter((field) => draft[field] && draft[field] !== saved[field]).map((field) => [
        field,
        draft[field],
      ]),
    )
    const values = validate(regionSchema, changes)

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
      title={t('region.title')}
      closeLabel={t('close')}
      dismissible={!updateProfile.isPending}
      actions={
        <>
          <Button variant="default" disabled={updateProfile.isPending} onClick={onClose}>
            {t('cancel')}
          </Button>
          <Button ref={submitRef} type="submit" form={formId} aria-busy={updateProfile.isPending || undefined}>
            {updateProfile.isPending ? t('region.saving') : t('region.save')}
          </Button>
        </>
      }
    >
      {open && (
        <form id={formId} ref={formRef} noValidate className={styles.form} onSubmit={handleSubmit}>
          <RegionOptionList
            listRef={timezoneListRef}
            label={t('region.timezoneLegend')}
            searchLabel={t('region.timezoneSearchLabel')}
            name={REGION_FIELDS.timezone}
            options={timeZoneOptions}
            value={draft[REGION_FIELDS.timezone]}
            error={fieldError(REGION_FIELDS.timezone)}
            onChange={selectTimezone}
          />
          <RegionOptionList
            listRef={countryListRef}
            label={t('region.countryLegend')}
            searchLabel={t('region.countrySearchLabel')}
            name={REGION_FIELDS.countryCode}
            options={countryOptions}
            value={draft[REGION_FIELDS.countryCode]}
            error={fieldError(REGION_FIELDS.countryCode)}
            onChange={selectCountry}
          />
          <FormError>{result?.formError && t(`errors.${result.formError}`)}</FormError>
        </form>
      )}
    </Dialog>
  )
}

export default RegionDialog
