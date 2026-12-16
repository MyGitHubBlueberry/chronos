import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import RegionOptionList from '../../settings/components/RegionOptionList.jsx'
import { useSettingsForm } from '../../settings/hooks/useSettingsForm.js'
import { useUpdateProfile } from '../../settings/mutations/useUpdateProfile.js'
import { centerCheckedOption } from '../../settings/region/centerCheckedOption.js'
import { toCountryOptions } from '../../settings/region/countryOptions.js'
import { findRegionFocusTarget } from '../../settings/region/findRegionFocusTarget.js'
import { toTimeZoneOptions } from '../../settings/region/timeZoneOptions.js'
import { REGION_FIELDS, REGION_FIELD_ORDER } from '../../settings/settings.constants.js'
import { regionSchema } from '../../settings/settings.schemas.js'
import { toRegionDraft } from '../toRegionDraft.js'
import styles from './WelcomeRegionForm.module.css'

const WelcomeRegionForm = ({ user }) => {
  const { t } = useTranslation('welcome')
  const { t: tSettings } = useTranslation('settings')
  const timezoneListRef = useRef(null)
  const countryListRef = useRef(null)
  const updateProfile = useUpdateProfile()
  const [initial] = useState(() => toRegionDraft(user))
  const [draft, setDraft] = useState(initial)
  const timeZoneOptions = useMemo(() => toTimeZoneOptions(initial[REGION_FIELDS.timezone]), [initial])
  const countryOptions = useMemo(() => toCountryOptions(initial[REGION_FIELDS.countryCode]), [initial])
  const { formRef, submitRef, result, validate, showError } = useSettingsForm({
    fields: REGION_FIELD_ORDER,
    findField: findRegionFocusTarget,
  })

  useEffect(() => {
    centerCheckedOption(timezoneListRef.current)
    centerCheckedOption(countryListRef.current)
  }, [])

  const errorCopy = (key) => key && tSettings(`errors.${key}`)

  const selectTimezone = (value) => setDraft((current) => ({ ...current, [REGION_FIELDS.timezone]: value }))

  const selectCountry = (value) => setDraft((current) => ({ ...current, [REGION_FIELDS.countryCode]: value }))

  const handleSubmit = (event) => {
    event.preventDefault()

    if (updateProfile.isPending) return

    const values = validate(regionSchema, draft)

    if (values) updateProfile.mutate(values, { onError: showError })
  }

  return (
    <form
      ref={formRef}
      noValidate
      className={styles.form}
      aria-busy={updateProfile.isPending || undefined}
      onSubmit={handleSubmit}
    >
      <div className={styles.pickers}>
        <RegionOptionList
          listRef={timezoneListRef}
          label={tSettings('region.timezoneLegend')}
          searchLabel={tSettings('region.timezoneSearchLabel')}
          name={REGION_FIELDS.timezone}
          options={timeZoneOptions}
          value={draft[REGION_FIELDS.timezone]}
          error={errorCopy(result?.fieldErrors?.[REGION_FIELDS.timezone])}
          onChange={selectTimezone}
        />
        <RegionOptionList
          listRef={countryListRef}
          label={tSettings('region.countryLegend')}
          searchLabel={tSettings('region.countrySearchLabel')}
          name={REGION_FIELDS.countryCode}
          options={countryOptions}
          value={draft[REGION_FIELDS.countryCode]}
          error={errorCopy(result?.fieldErrors?.[REGION_FIELDS.countryCode])}
          onChange={selectCountry}
        />
      </div>
      <FormError className={styles.formError}>{errorCopy(result?.formError)}</FormError>
      <div className={styles.footer}>
        <Button
          ref={submitRef}
          type="submit"
          className={styles.submit}
          aria-busy={updateProfile.isPending || undefined}
        >
          {updateProfile.isPending ? t('saving') : t('continue')}
        </Button>
      </div>
    </form>
  )
}

export default WelcomeRegionForm
