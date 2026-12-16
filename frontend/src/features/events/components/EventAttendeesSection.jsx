import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Disclosure from '../../../shared/ui/Disclosure/Disclosure.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import { FOCUS_FALLBACK_ATTRIBUTE } from '../../calendarSettings/calendarSettingsView.constants.js'
import LiveStatus from '../../calendarSettings/components/LiveStatus.jsx'
import SettingsList from '../../calendarSettings/components/SettingsList.jsx'
import { formatInviteDates } from '../../calendarSettings/format/formatInviteDates.js'
import { toAttendeeLabel } from '../../calendarSettings/format/toAttendeeLabel.js'
import { useRowFocusFallback } from '../../calendarSettings/hooks/useRowFocusFallback.js'
import { invitesQueryOptions } from '../../calendarSettings/queries/invitesQueryOptions.js'
import { toEventAttendance } from '../../calendarSettings/viewModels/toEventAttendance.js'
import { useRemoveInvitee } from '../mutations/useRemoveInvitee.js'
import EventAttendeeRow from './EventAttendeeRow.jsx'
import styles from './EventAttendeesSection.module.css'

const fallbackProps = { [FOCUS_FALLBACK_ATTRIBUTE]: '' }

const EventAttendeesSection = ({ calendarId, eventId, isRecurring }) => {
  const { t } = useTranslation('events')
  const { t: tInvite } = useTranslation('calendarSettings')
  const { containerRef, rememberFallback, restoreFocus } = useRowFocusFallback()
  const [status, setStatus] = useState('')
  const invitesQuery = useQuery(invitesQueryOptions(calendarId, { eventId }))
  const removeInvitee = useRemoveInvitee()
  const [busyIds, setBusyIds] = useState([])
  const attendees = toEventAttendance(invitesQuery.data ?? [])

  const handleRemove = (invite) => {
    const name = isolate(toAttendeeLabel(invite, tInvite))
    const dates = formatInviteDates(invite, { isRecurring, t: tInvite })

    setStatus('')
    rememberFallback(
      attendees.map(({ id }) => id),
      invite.id,
    )
    setBusyIds((current) => [...current, invite.id])
    removeInvitee
      .mutateAsync({ calendarId, eventId, userId: invite.invitedUserId, occurrenceStart: invite.occurrenceStart })
      .then(
        () => {
          setStatus(
            dates ? tInvite('eventInvite.removedDates', { name, dates }) : tInvite('eventInvite.removed', { name }),
          )
          restoreFocus()
        },
        () => undefined,
      )
      .finally(() => setBusyIds((current) => current.filter((id) => id !== invite.id)))
  }

  const renderBody = () => {
    if (invitesQuery.isPending) return <p className={styles.empty}>{t('invitees.loading')}</p>

    if (invitesQuery.isError && !invitesQuery.data) {
      return (
        <div className={styles.loadError}>
          <FormError>{t('invitees.loadError')}</FormError>
          <Button variant="default" onClick={() => invitesQuery.refetch()}>
            {t('invitees.retry')}
          </Button>
        </div>
      )
    }

    if (attendees.length === 0) {
      return (
        <p className={styles.empty} tabIndex={-1} {...fallbackProps}>
          {t('invitees.empty')}
        </p>
      )
    }

    return (
      <SettingsList>
        {attendees.map((invite) => (
          <EventAttendeeRow
            key={invite.id}
            invite={invite}
            isRecurring={isRecurring}
            isBusy={busyIds.includes(invite.id)}
            onRemove={handleRemove}
          />
        ))}
      </SettingsList>
    )
  }

  return (
    <div ref={containerRef}>
      <Disclosure title={t('invitees.title')} headingLevel={2} defaultOpen>
        <div className={styles.stack}>
          {renderBody()}
          <FormError>{removeInvitee.error && t('invitees.actionError')}</FormError>
          <LiveStatus>{status}</LiveStatus>
        </div>
      </Disclosure>
    </div>
  )
}

export default EventAttendeesSection
