import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AuthStatusLayout from '../../auth/layouts/AuthStatusLayout.jsx'
import InviteMessage from './InviteMessage.jsx'

const InviteLoading = ({ announce = true }) => {
  const { t } = useTranslation('invites')

  return (
    <AuthStatusLayout>
      <InviteMessage
        role={announce ? 'status' : undefined}
        focusOnMount={false}
        title={t('loading.title')}
        body={t('loading.body')}
      />
    </AuthStatusLayout>
  )
}

export default InviteLoading
