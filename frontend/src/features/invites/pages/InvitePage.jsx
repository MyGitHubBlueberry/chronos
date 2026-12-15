import { useEffectEvent, useLayoutEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { hasSession } from '../../../shared/api/index.js'
import InviteFlow from '../components/InviteFlow.jsx'
import InviteStatusView from '../components/InviteStatusView.jsx'
import { INVITE_STATUS_KINDS } from '../invites.constants.js'
import { savePendingInvite } from '../pendingInvite.js'
import { readInviteEntry } from '../readInviteEntry.js'

const InvitePage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [entry] = useState(() => readInviteEntry(location.hash))
  const [isGuest] = useState(() => !hasSession())

  const persistAndStrip = useEffectEvent(() => {
    if (entry.hashToken) savePendingInvite(entry.hashToken)
    if (location.hash) {
      navigate({ pathname: location.pathname, search: location.search }, { replace: true, state: location.state })
    }
  })

  useLayoutEffect(() => {
    persistAndStrip()
  }, [])

  if (!entry.token) return <InviteStatusView kind={INVITE_STATUS_KINDS.missing} />

  return <InviteFlow token={entry.token} isGuest={isGuest} />
}

export default InvitePage
