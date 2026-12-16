import { useId, useRef, useState } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import { ChevronDownIcon, ICON_SIZES } from '../../../shared/ui/icons/index.js'
import {
  RECURRENCE_SCOPE_LABEL_KEYS,
  RECURRENCE_SCOPES,
  REMINDER_ANCHORS,
  REMINDER_OFFSET_UNITS,
} from '../events.constants.js'
import { REMINDER_SCOPE_HINT_KEYS, REMINDER_SCOPE_OPTIONS } from '../forms/eventForm.constants.js'
import EventScopeField from './EventScopeField.jsx'
import styles from './ReminderDialog.module.css'

const UNIT_OPTIONS = Object.values(REMINDER_OFFSET_UNITS)

const ReminderDialog = ({ open, showScope, reminderTitle, onSubmit, onClose }) => {
  const { t } = useTranslation('events')
  const formId = useId()
  const unitSelectId = useId()
  const amountRef = useRef(null)
  const [isPending, setPending] = useState(false)
  const [amount, setAmount] = useState('15')
  const [unit, setUnit] = useState(REMINDER_OFFSET_UNITS.minutes)
  const [scope, setScope] = useState(RECURRENCE_SCOPES.this)
  const [formErrorKey, setFormErrorKey] = useState(null)

  const handleSubmit = async (submitEvent) => {
    submitEvent.preventDefault()
    submitEvent.stopPropagation()

    if (isPending) return

    const offset = Number(amount)

    if (!Number.isInteger(offset) || offset < 1) {
      setFormErrorKey('reminders.actionError')
      amountRef.current?.focus()
      return
    }

    setFormErrorKey(null)
    setPending(true)

    try {
      await Promise.resolve(
        onSubmit({
          type: 'reminder',
          title: reminderTitle,
          anchor: REMINDER_ANCHORS.beforeStart,
          offset,
          offset_unit: unit,
          ...(showScope ? { scope } : {}),
        }),
      )
      onClose()
    } catch {
      setFormErrorKey('reminders.actionError')
    } finally {
      setPending(false)
    }
  }

  const unitCount = Number(amount) || 2

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('reminders.dialogTitle')}
      closeLabel={t('form.close')}
      dismissible={!isPending}
      initialFocusRef={amountRef}
      actions={
        <>
          <Button variant="default" disabled={isPending} onClick={onClose}>
            {t('reminders.cancel')}
          </Button>
          <Button type="submit" form={formId} aria-busy={isPending || undefined}>
            {t(isPending ? 'reminders.sending' : 'reminders.send')}
          </Button>
        </>
      }
    >
      <form id={formId} noValidate className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <Input
            ref={amountRef}
            type="number"
            min="1"
            label={t('reminders.amountLabel')}
            name="amount"
            value={amount}
            required
            className={styles.amountField}
            onChange={(changeEvent) => setAmount(changeEvent.target.value)}
          />
          <div className={styles.unitField}>
            <label htmlFor={unitSelectId} className={styles.label}>
              {t('reminders.unitLabel')}
            </label>
            <div className={styles.control}>
              <select
                id={unitSelectId}
                name="offset_unit"
                className={styles.select}
                value={unit}
                onChange={(changeEvent) => setUnit(changeEvent.target.value)}
              >
                {UNIT_OPTIONS.map((value) => (
                  <option key={value} value={value}>
                    {t(`reminders.unit.${value}`, { count: unitCount })}
                  </option>
                ))}
              </select>
              <ChevronDownIcon size={ICON_SIZES.small} className={styles.chevron} />
            </div>
          </div>
        </div>
        {showScope && (
          <EventScopeField
            legend={t('reminders.scopeLegend')}
            options={REMINDER_SCOPE_OPTIONS.map((value) => ({
              value,
              label: t(RECURRENCE_SCOPE_LABEL_KEYS[value]),
              hint: t(REMINDER_SCOPE_HINT_KEYS[value]),
            }))}
            value={scope}
            onChange={setScope}
          />
        )}
        <FormError>{formErrorKey && t(formErrorKey)}</FormError>
      </form>
    </Dialog>
  )
}

export default ReminderDialog
