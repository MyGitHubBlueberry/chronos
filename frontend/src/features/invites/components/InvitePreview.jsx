import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import { CalendarIcon, ICON_SIZES, ICON_STROKE_WIDTHS } from '../../../shared/ui/icons/index.js'
import statusStyles from '../../auth/authStatus.module.css'
import AuthStatusLayout from '../../auth/layouts/AuthStatusLayout.jsx'
import { formatInviteExpiry } from '../formatInviteExpiry.js'
import { toInvitePreviewCopyKeys } from '../toInvitePreviewCopyKeys.js'
import InviteGuestActions from './InviteGuestActions.jsx'
import InviteJoinActions from './InviteJoinActions.jsx'
import InviteMessage from './InviteMessage.jsx'

const InvitePreview = ({ preview, isGuest, isJoining, errorKind, onJoin, onDismiss }) => {
  const { t } = useTranslation('invites')
  const expiry = formatInviteExpiry(preview.expiresAt)
  const copyKeys = toInvitePreviewCopyKeys(preview)
  const values = { calendar: preview.calendarTitle, event: preview.eventTitle, inviter: preview.inviterName }

  return (
    <AuthStatusLayout icon={<CalendarIcon size={ICON_SIZES.hero} strokeWidth={ICON_STROKE_WIDTHS.hero} />}>
      <InviteMessage
        title={t(copyKeys.title, values)}
        body={t(copyKeys.body, values)}
        meta={expiry ? <time dateTime={expiry.iso}>{t('preview.expires', { date: expiry.label })}</time> : null}
      />
      <FormError className={statusStyles.formError}>{errorKind ? t(`errors.${errorKind}`) : null}</FormError>
      {isGuest ? (
        <InviteGuestActions loginLabelKey={copyKeys.guestLogin} />
      ) : (
        <InviteJoinActions
          joinLabelKey={copyKeys.join}
          joiningLabelKey={copyKeys.joining}
          isJoining={isJoining}
          onJoin={() => onJoin(preview)}
          onDismiss={onDismiss}
        />
      )}
    </AuthStatusLayout>
  )
}

export default InvitePreview
