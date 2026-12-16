import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Disclosure from '../../../shared/ui/Disclosure/Disclosure.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import { INVITE_STATUSES } from '../../calendarSettings/calendarSettings.constants.js'
import SettingsList from '../../calendarSettings/components/SettingsList.jsx'
import { invitesQueryOptions } from '../../calendarSettings/queries/invitesQueryOptions.js'
import { useRemoveInvitee } from '../mutations/useRemoveInvitee.js'
import EventAttendeeRow from './EventAttendeeRow.jsx'
import styles from './EventAttendeesSection.module.css'

const EventAttendeesSection = ({ calendarId, eventId }) => {
  const { t } = useTranslation('events')
  const invitesQuery = useQuery(invitesQueryOptions(calendarId, { eventId }))
  const removeInvitee = useRemoveInvitee()
  const [busyIds, setBusyIds] = useState([])
  const attendees = (invitesQuery.data ?? []).filter((invite) => invite.status === INVITE_STATUSES.accepted)

  const handleRemove = (invite) => {
    setBusyIds((current) => [...current, invite.id])
    removeInvitee
      .mutateAsync({ calendarId, eventId, userId: invite.invitedUserId })
      .catch(() => undefined)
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
      return <p className={styles.empty}>{t('invitees.empty')}</p>
    }

    return (
      <SettingsList>
        {attendees.map((invite) => (
          <EventAttendeeRow
            key={invite.id}
            invite={invite}
            isBusy={busyIds.includes(invite.id)}
            onRemove={handleRemove}
          />
        ))}
      </SettingsList>
    )
  }

  return (
    <Disclosure title={t('invitees.title')} headingLevel={2} defaultOpen>
      <div className={styles.stack}>
        {renderBody()}
        <FormError>{removeInvitee.error && t('invitees.actionError')}</FormError>
      </div>
    </Disclosure>
  )
}

export default EventAttendeesSection
