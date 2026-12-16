import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Disclosure from '../../../shared/ui/Disclosure/Disclosure.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { PlusIcon } from '../../../shared/ui/icons/index.js'
import { useNow } from '../../notifications/hooks/useNow.js'
import { FOCUS_FALLBACK_ATTRIBUTE, INVITE_EXPIRY_TICK_MS } from '../calendarSettingsView.constants.js'
import { useRowFocusFallback } from '../hooks/useRowFocusFallback.js'
import { useRevokeInvite } from '../mutations/useRevokeInvite.js'
import { invitesQueryOptions } from '../queries/invitesQueryOptions.js'
import { toCalendarSettingsErrorKey } from '../toCalendarSettingsErrorKey.js'
import { toInviteSentMessage } from '../toInviteSentMessage.js'
import { isInviteOpen } from '../viewModels/isInviteOpen.js'
import InviteDialog from './InviteDialog.jsx'
import InviteRow from './InviteRow.jsx'
import LiveStatus from './LiveStatus.jsx'
import SettingsList from './SettingsList.jsx'
import styles from './InvitesSection.module.css'

const fallbackProps = { [FOCUS_FALLBACK_ATTRIBUTE]: '' }

const InvitesSection = ({ calendarId, canInvite, eventId, eventTitle, isRecurring, occurrenceStart, occurrenceDay }) => {
  const { t } = useTranslation('calendarSettings')
  const invitesQuery = useQuery(invitesQueryOptions(calendarId, { eventId }))
  const now = useNow(INVITE_EXPIRY_TICK_MS)
  const revokeInvite = useRevokeInvite()
  const { containerRef, rememberFallback, restoreFocus } = useRowFocusFallback()
  const [isDialogOpen, setDialogOpen] = useState(false)
  const [dialogKey, setDialogKey] = useState(0)
  const [status, setStatus] = useState('')
  const [revokingIds, setRevokingIds] = useState([])
  const openInvites = (invitesQuery.data ?? []).filter((invite) => isInviteOpen(invite, now))

  const repeatingEventIds = new Set(
    (invitesQuery.data ?? []).filter((invite) => invite.occurrenceStart).map((invite) => invite.eventId),
  )

  const openDialog = () => {
    setStatus('')
    setDialogKey((key) => key + 1)
    setDialogOpen(true)
  }

  const handleRevoke = (inviteId) => {
    setStatus('')
    rememberFallback(
      openInvites.map((invite) => invite.id),
      inviteId,
    )
    setRevokingIds((current) => [...current, inviteId])
    revokeInvite
      .mutateAsync({ calendarId, inviteId })
      .then(
        () => {
          setStatus(t('invites.revoked'))
          restoreFocus()
        },
        () => undefined,
      )
      .finally(() => setRevokingIds((current) => current.filter((id) => id !== inviteId)))
  }

  const handleInvited = ({ recipient, scope }) =>
    setStatus(
      eventId
        ? toInviteSentMessage(t, { recipient, scope, eventTitle, occurrenceDay })
        : t('invites.sent', { recipient: isolate(recipient) }),
    )

  const renderBody = () => {
    if (invitesQuery.isPending) return <p className={styles.empty}>{t('invites.loading')}</p>

    if (invitesQuery.isError && !invitesQuery.data) {
      return (
        <div className={styles.loadError}>
          <FormError>{t('invites.loadError')}</FormError>
          <Button variant="default" onClick={() => invitesQuery.refetch()}>
            {t('invites.retry')}
          </Button>
        </div>
      )
    }

    if (openInvites.length === 0) {
      return (
        <p className={styles.empty} tabIndex={-1} {...fallbackProps}>
          {t('invites.empty')}
        </p>
      )
    }

    return (
      <SettingsList>
        {openInvites.map((invite) => (
          <InviteRow
            key={invite.id}
            invite={invite}
            isRecurring={isRecurring || repeatingEventIds.has(invite.eventId)}
            isRevoking={revokingIds.includes(invite.id)}
            onRevoke={handleRevoke}
          />
        ))}
      </SettingsList>
    )
  }

  return (
    <div ref={containerRef}>
      <Disclosure
        title={t('invites.title')}
        headingLevel={2}
        defaultOpen
        actions={
          canInvite && <IconButton label={t('invites.add')} icon={<PlusIcon />} onClick={openDialog} {...fallbackProps} />
        }
      >
        <div className={styles.stack}>
          {renderBody()}
          {!canInvite && <p className={styles.footnote}>{t('invites.unavailable')}</p>}
          <FormError>{revokeInvite.error && t(toCalendarSettingsErrorKey(revokeInvite.error))}</FormError>
          <LiveStatus>{status}</LiveStatus>
        </div>
        {canInvite && (
          <InviteDialog
            key={dialogKey}
            open={isDialogOpen}
            calendarId={calendarId}
            eventId={eventId}
            eventTitle={eventTitle}
            isRecurring={isRecurring}
            occurrenceStart={occurrenceStart}
            occurrenceDay={occurrenceDay}
            onClose={() => setDialogOpen(false)}
            onInvited={handleInvited}
          />
        )}
      </Disclosure>
    </div>
  )
}

export default InvitesSection
