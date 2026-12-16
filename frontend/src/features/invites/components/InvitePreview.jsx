import { isolateValues } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { useTimeFormat } from '../../../shared/timeFormat/index.js'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import { CalendarIcon, ICON_SIZES, ICON_STROKE_WIDTHS } from '../../../shared/ui/icons/index.js'
import statusStyles from '../../auth/authStatus.module.css'
import AuthStatusLayout from '../../auth/layouts/AuthStatusLayout.jsx'
import { formatOccurrenceDate } from '../../events/recurrence/formatOccurrenceDate.js'
import { formatInviteExpiry } from '../formatInviteExpiry.js'
import { INVITE_ERROR_COPY_SECTIONS, INVITE_INTENTS, INVITE_PREVIEW_STATUSES, INVITE_TYPES } from '../invites.constants.js'
import { toInvitePreviewCopyKeys } from '../toInvitePreviewCopyKeys.js'
import InviteGuestActions from './InviteGuestActions.jsx'
import InviteJoinActions from './InviteJoinActions.jsx'
import InviteMessage from './InviteMessage.jsx'

const InvitePreview = ({ preview, isGuest, pendingIntent, failure, onJoin, onDecline, onDismiss }) => {
  const { t } = useTranslation('invites')
  const { hourCycle } = useTimeFormat()
  const expiry = formatInviteExpiry(preview.expiresAt, hourCycle)
  const copyKeys = toInvitePreviewCopyKeys(preview)
  const isDeclinable =
    preview.type === INVITE_TYPES.direct &&
    (preview.status === INVITE_PREVIEW_STATUSES.pending || pendingIntent === INVITE_INTENTS.decline)
  const values = isolateValues({
    calendar: preview.calendarTitle,
    event: preview.eventTitle,
    inviter: preview.inviterName,
    date: formatOccurrenceDate(preview.occurrenceStart, preview.isAllDay),
  })

  return (
    <AuthStatusLayout icon={<CalendarIcon size={ICON_SIZES.hero} strokeWidth={ICON_STROKE_WIDTHS.hero} />}>
      <InviteMessage
        title={t(copyKeys.title, values)}
        body={t(copyKeys.body, values)}
        isQuietBody={preview.type === INVITE_TYPES.joinLink}
        meta={expiry ? <time dateTime={expiry.iso}>{t(copyKeys.expiry, { date: expiry.label })}</time> : null}
      />
      <FormError className={statusStyles.formError}>
        {failure ? t(`${INVITE_ERROR_COPY_SECTIONS[failure.intent]}.${failure.kind}`) : null}
      </FormError>
      {isGuest ? (
        <InviteGuestActions loginLabelKey={copyKeys.guestLogin} />
      ) : (
        <InviteJoinActions
          joinLabelKey={copyKeys.join}
          joiningLabelKey={copyKeys.joining}
          pendingIntent={pendingIntent}
          onJoin={() => onJoin(preview)}
          onDecline={isDeclinable ? () => onDecline(preview) : undefined}
          onDismiss={onDismiss}
        />
      )}
    </AuthStatusLayout>
  )
}

export default InvitePreview
