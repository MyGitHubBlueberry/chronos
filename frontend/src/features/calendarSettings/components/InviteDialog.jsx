import { useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { toFieldErrors } from '../../../shared/forms/toFieldErrors.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import SegmentedControl from '../../../shared/ui/SegmentedControl/SegmentedControl.jsx'
import DevLinkReveal from '../../../dev/DevLinkReveal.jsx'
import EventScopeField from '../../events/components/EventScopeField.jsx'
import { RECURRENCE_SCOPES } from '../../events/events.constants.js'
import { dateFormatters } from '../../events/format/dateFormatters.js'
import { INVITE_RECIPIENT_ERROR_KEYS, INVITE_TYPES, JOIN_LINK_PATH } from '../calendarSettings.constants.js'
import { directInviteSchema, joinLinkSchema } from '../calendarSettings.schemas.js'
import {
  INVITE_EMAIL_MAX_LENGTH,
  INVITE_FORM_FIELDS,
  INVITE_LOGIN_MAX_LENGTH,
  INVITE_LOGIN_MIN_LENGTH,
  INVITE_MODE_LABEL_KEYS,
  INVITE_MODES,
  INVITE_SCOPE_HINT_KEYS,
  INVITE_SCOPE_LABEL_KEYS,
  INVITE_SCOPE_OPTIONS,
  JOIN_LINK_DEFAULT_DAYS,
} from '../calendarSettingsView.constants.js'
import { dayKeyFromToday } from '../forms/dayKeyFromToday.js'
import { useCreateInvite } from '../mutations/useCreateInvite.js'
import { toCalendarSettingsErrorKey } from '../toCalendarSettingsErrorKey.js'
import JoinLinkResult from './JoinLinkResult.jsx'
import styles from './InviteDialog.module.css'

const InviteDialog = ({
  open,
  calendarId,
  eventId,
  eventTitle,
  isRecurring,
  occurrenceStart,
  occurrenceDay,
  onClose,
  onInvited,
}) => {
  const { t } = useTranslation('calendarSettings')
  const formId = useId()
  const recipientHintId = useId()
  const expiresHintId = useId()
  const recipientRef = useRef(null)
  const expiresRef = useRef(null)
  const { mutateAsync, isPending } = useCreateInvite()
  const [mode, setMode] = useState(INVITE_TYPES.direct)
  const [scope, setScope] = useState(RECURRENCE_SCOPES.this)
  const [fieldErrors, setFieldErrors] = useState({})
  const [formErrorKey, setFormErrorKey] = useState(null)
  const [joinUrl, setJoinUrl] = useState(null)
  const [devInviteUrl, setDevInviteUrl] = useState(null)
  const [pendingInvite, setPendingInvite] = useState(null)
  const isEventInvite = Boolean(eventId)
  const isSeriesInvite = isEventInvite && Boolean(isRecurring)
  const canChooseScope = isSeriesInvite && Boolean(occurrenceStart && occurrenceDay)
  const inviteScope = canChooseScope ? scope : RECURRENCE_SCOPES.all
  const isDirect = mode === INVITE_TYPES.direct

  const handleModeChange = (nextMode) => {
    setMode(nextMode)
    setFieldErrors({})
    setFormErrorKey(null)
  }

  const handleScopeChange = (nextScope) => {
    setScope(nextScope)
    setFieldErrors({})
    setFormErrorKey(null)
  }

  const showFieldError = (errors) => {
    const target = isDirect ? recipientRef.current : expiresRef.current

    flushSync(() => setFieldErrors(errors))
    target?.focus()
  }

  const submitDirect = async (formData) => {
    const parsed = directInviteSchema.safeParse(formData)

    if (!parsed.success) {
      showFieldError(toFieldErrors(parsed.error))
      return
    }

    setFieldErrors({})

    const recipient = parsed.data[INVITE_FORM_FIELDS.recipient]

    const invite = await mutateAsync({
      calendarId,
      values: {
        type: INVITE_TYPES.direct,
        recipient,
        eventId,
        occurrenceStart: inviteScope === RECURRENCE_SCOPES.this ? occurrenceStart : undefined,
      },
    })
    const sent = { recipient, scope: isSeriesInvite ? inviteScope : null }

    if (import.meta.env.DEV && invite.token) {
      setPendingInvite(sent)
      setDevInviteUrl(new URL(JOIN_LINK_PATH(invite.token), window.location.origin).href)
      return
    }

    onInvited(sent)
    onClose()
  }

  const handleDevContinue = () => {
    onInvited(pendingInvite)
    onClose()
  }

  const submitJoinLink = async (formData) => {
    const parsed = joinLinkSchema.safeParse(formData)

    if (!parsed.success) {
      showFieldError(toFieldErrors(parsed.error))
      return
    }

    setFieldErrors({})

    const invite = await mutateAsync({
      calendarId,
      values: { type: INVITE_TYPES.joinLink, expiresAt: parsed.data[INVITE_FORM_FIELDS.expiresOn] },
    })

    if (invite.joinPath) {
      setJoinUrl(new URL(invite.joinPath, window.location.origin).href)
    } else {
      onClose()
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    event.stopPropagation()

    if (isPending) return

    const formData = Object.fromEntries(new FormData(event.currentTarget))

    setFormErrorKey(null)

    try {
      await (isDirect ? submitDirect(formData) : submitJoinLink(formData))
    } catch (error) {
      const errorKey = toCalendarSettingsErrorKey(error)

      if (isDirect && INVITE_RECIPIENT_ERROR_KEYS.includes(errorKey)) {
        showFieldError({ [INVITE_FORM_FIELDS.recipient]: errorKey })
      } else {
        setFormErrorKey(errorKey)
      }
    }
  }

  const clearFieldError = (field) =>
    setFieldErrors((current) => (current[field] ? { ...current, [field]: undefined } : current))

  const fieldError = (field) =>
    fieldErrors[field] && t(fieldErrors[field], { min: INVITE_LOGIN_MIN_LENGTH, max: INVITE_LOGIN_MAX_LENGTH })
  const dialogTitle = isEventInvite ? t('eventInvite.title', { title: isolate(eventTitle) }) : t('inviteDialog.title')
  const modeOptions = INVITE_MODES.map((value) => ({ value, label: t(INVITE_MODE_LABEL_KEYS[value]) }))

  const scopeOptions = canChooseScope
    ? INVITE_SCOPE_OPTIONS.map((value) => ({
        value,
        label: t(INVITE_SCOPE_LABEL_KEYS[value], { date: dateFormatters.weekdayDate.format(occurrenceDay) }),
        hint: t(INVITE_SCOPE_HINT_KEYS[value]),
      }))
    : []

  const formActions = (
    <>
      <Button variant="default" disabled={isPending} onClick={onClose}>
        {t('common.cancel')}
      </Button>
      <Button type="submit" form={formId} aria-busy={isPending || undefined}>
        {isDirect
          ? t(isPending ? 'inviteDialog.sending' : 'inviteDialog.send')
          : t(isPending ? 'inviteDialog.creatingLink' : 'inviteDialog.createLink')}
      </Button>
    </>
  )

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={joinUrl ? t('inviteDialog.linkCreatedTitle') : devInviteUrl ? 'Invite sent (dev)' : dialogTitle}
      closeLabel={t('common.close')}
      dismissible={!joinUrl && !devInviteUrl && !isPending}
      initialFocusRef={recipientRef}
      actions={
        joinUrl ? (
          <Button onClick={onClose}>{t('common.done')}</Button>
        ) : devInviteUrl ? (
          <Button onClick={handleDevContinue}>{t('common.done')}</Button>
        ) : (
          formActions
        )
      }
    >
      {joinUrl ? (
        <JoinLinkResult url={joinUrl} />
      ) : devInviteUrl ? (
        <DevLinkReveal url={devInviteUrl} label="Dev: skip waiting for the invite email, use this link instead" />
      ) : (
        <form id={formId} noValidate className={styles.form} onSubmit={handleSubmit}>
          {!isEventInvite && (
            <SegmentedControl
              legend={t('inviteDialog.modeLegend')}
              options={modeOptions}
              value={mode}
              onChange={handleModeChange}
              hideLegend
            />
          )}
          {isDirect ? (
            <div className={styles.field}>
              <Input
                key={INVITE_TYPES.direct}
                ref={recipientRef}
                label={t('inviteDialog.recipientLabel')}
                name={INVITE_FORM_FIELDS.recipient}
                required
                maxLength={INVITE_EMAIL_MAX_LENGTH}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-describedby={recipientHintId}
                onChange={() => clearFieldError(INVITE_FORM_FIELDS.recipient)}
                error={fieldError(INVITE_FORM_FIELDS.recipient)}
              />
              <p id={recipientHintId} className={styles.hint}>
                {t('inviteDialog.recipientHint')}
              </p>
              {isSeriesInvite && !canChooseScope && <p className={styles.hint}>{t('eventInvite.scopeHints.all')}</p>}
            </div>
          ) : (
            <div className={styles.field}>
              <Input
                key={INVITE_TYPES.joinLink}
                ref={expiresRef}
                type="date"
                label={t('inviteDialog.expiresLabel')}
                name={INVITE_FORM_FIELDS.expiresOn}
                required
                min={dayKeyFromToday()}
                defaultValue={dayKeyFromToday(JOIN_LINK_DEFAULT_DAYS)}
                aria-describedby={expiresHintId}
                onChange={() => clearFieldError(INVITE_FORM_FIELDS.expiresOn)}
                error={fieldError(INVITE_FORM_FIELDS.expiresOn)}
              />
              <p id={expiresHintId} className={styles.hint}>
                {t('inviteDialog.expiresHint')}
              </p>
            </div>
          )}
          {canChooseScope && (
            <EventScopeField
              legend={t('eventInvite.scopeLegend')}
              options={scopeOptions}
              value={scope}
              onChange={handleScopeChange}
            />
          )}
          <FormError>{formErrorKey && t(formErrorKey)}</FormError>
        </form>
      )}
    </Dialog>
  )
}

export default InviteDialog
