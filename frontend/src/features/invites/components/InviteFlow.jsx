import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { CALENDARS_LOCATION_NOTICE_KEY } from '../../calendar/calendar.constants.js'
import { calendarsQueryOptions } from '../../calendar/queries/calendarsQueryOptions.js'
import { useAcceptWhenAlreadyMember } from '../hooks/useAcceptWhenAlreadyMember.js'
import { useClearPendingInviteOn } from '../hooks/useClearPendingInviteOn.js'
import {
  INVITE_ERROR_KINDS,
  INVITE_INTENTS,
  INVITE_STATUS_KINDS,
  INVITE_TYPES,
  RETRYABLE_STATUS_KINDS,
} from '../invites.constants.js'
import { isInviteCalendarMember } from '../isInviteCalendarMember.js'
import { isJoinablePreviewStatus } from '../isJoinablePreviewStatus.js'
import { useDeclineInvite } from '../mutations/useDeclineInvite.js'
import { useJoinInvite } from '../mutations/useJoinInvite.js'
import { clearPendingInvite } from '../pendingInvite.js'
import { invitePreviewQueryOptions } from '../queries/invitePreviewQueryOptions.js'
import { resolveInviteStatusKind } from '../resolveInviteStatusKind.js'
import { toDeclineNotice } from '../toDeclineNotice.js'
import { toInviteAuthHref } from '../toInviteAuthHref.js'
import { toInviteErrorKind } from '../toInviteErrorKind.js'
import { toJoinNotice } from '../toJoinNotice.js'
import InviteLoading from './InviteLoading.jsx'
import InvitePreview from './InvitePreview.jsx'
import InviteStatusView from './InviteStatusView.jsx'

const InviteFlow = ({ token, isGuest }) => {
  const navigate = useNavigate()
  const previewQuery = useQuery(invitePreviewQueryOptions(token))
  const calendarsQuery = useQuery({
    ...calendarsQueryOptions(),
    staleTime: 0,
    retry: false,
    refetchInterval: false,
    enabled: !isGuest,
  })
  const join = useJoinInvite()
  const decline = useDeclineInvite()
  const [failure, setFailure] = useState(null)
  const [retryKind, setRetryKind] = useState(null)
  const preview = previewQuery.data ?? null
  const isJoining = join.isPending || join.isSuccess
  const isDeclining = decline.isPending || decline.isSuccess
  const pendingIntent = (isJoining && INVITE_INTENTS.join) || (isDeclining && INVITE_INTENTS.decline) || null
  const hasMembership = !isGuest && calendarsQuery.isFetchedAfterMount
  const isAlreadyMember = hasMembership && preview !== null && isInviteCalendarMember(calendarsQuery.data, preview)
  const statusKind = resolveInviteStatusKind({
    responseErrorKind: failure?.kind,
    previewError: previewQuery.isError ? previewQuery.error : null,
    hasResponded: pendingIntent !== null,
    preview,
    isAlreadyMember,
    isMembershipPending: !isGuest && !hasMembership && preview !== null && !preview.isEventInvite,
  })
  const viewKind = statusKind ?? (previewQuery.isPending && previewQuery.isFetching ? retryKind : null)
  const isJoinable = preview !== null && isJoinablePreviewStatus(preview.status)

  useClearPendingInviteOn(statusKind)
  useAcceptWhenAlreadyMember({
    token,
    shouldAccept:
      statusKind === INVITE_STATUS_KINDS.alreadyMember && preview?.type === INVITE_TYPES.direct && isJoinable,
  })

  const handleError = (intent) => (error) => {
    const kind = toInviteErrorKind(error)

    if (kind === INVITE_ERROR_KINDS.unauthorized) {
      navigate(toInviteAuthHref(ROUTES.login), { replace: true })
      return
    }

    setFailure({ kind, intent })
  }

  const leaveWithNotice = (notice) => {
    clearPendingInvite()
    navigate(ROUTES.calendars, { replace: true, state: { [CALENDARS_LOCATION_NOTICE_KEY]: notice } })
  }

  const handleJoin = (target) => {
    setFailure(null)
    join.mutate(
      { token, type: target.type },
      { onSuccess: () => leaveWithNotice(toJoinNotice(target)), onError: handleError(INVITE_INTENTS.join) },
    )
  }

  const handleDecline = (target) => {
    setFailure(null)
    decline.mutate(token, {
      onSuccess: () => leaveWithNotice(toDeclineNotice(target)),
      onError: handleError(INVITE_INTENTS.decline),
    })
  }

  const handleRetry = () => {
    setRetryKind(viewKind)
    previewQuery.refetch()
  }

  if (viewKind) {
    const canRetry = !pendingIntent && !preview && RETRYABLE_STATUS_KINDS.includes(viewKind)

    return (
      <InviteStatusView
        key={viewKind}
        kind={viewKind}
        isEvent={preview?.isEventInvite ?? false}
        values={{ calendar: preview?.calendarTitle }}
        calendarId={viewKind === INVITE_STATUS_KINDS.alreadyMember ? preview?.calendarId : undefined}
        switchAccountToken={viewKind === INVITE_STATUS_KINDS.notRecipient ? token : undefined}
        onRetry={canRetry ? handleRetry : undefined}
        isRetrying={canRetry && previewQuery.isFetching}
      />
    )
  }

  if (!preview || (!preview.isEventInvite && !isGuest && !hasMembership)) return <InviteLoading />

  return (
    <InvitePreview
      preview={preview}
      isGuest={isGuest}
      pendingIntent={pendingIntent}
      failure={failure}
      onJoin={handleJoin}
      onDecline={handleDecline}
      onDismiss={clearPendingInvite}
    />
  )
}

export default InviteFlow
