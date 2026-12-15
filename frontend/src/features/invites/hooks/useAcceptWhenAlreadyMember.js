import { useEffect, useEffectEvent, useRef } from 'react'
import { INVITE_TYPES } from '../invites.constants.js'
import { useJoinInvite } from '../mutations/useJoinInvite.js'

export const useAcceptWhenAlreadyMember = ({ token, shouldAccept }) => {
  const accept = useJoinInvite()
  const sentRef = useRef(false)

  const send = useEffectEvent(() => {
    sentRef.current = true
    accept.mutate({ token, type: INVITE_TYPES.direct })
  })

  useEffect(() => {
    if (shouldAccept && !sentRef.current) send()
  }, [shouldAccept])
}
