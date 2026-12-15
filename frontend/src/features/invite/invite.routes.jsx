import { ROUTES } from '../../app/routes.constants.js'
import { inviteRespondAction } from './actions/inviteRespondAction.js'
import { invitePreviewLoader } from './loaders/invitePreviewLoader.js'
import InvitePage from './pages/InvitePage.jsx'
import InvitePending from './pages/InvitePending.jsx'

export const inviteRoutes = [
  {
    path: ROUTES.invite,
    Component: InvitePage,
    HydrateFallback: InvitePending,
    loader: invitePreviewLoader,
    shouldRevalidate: () => true,
    action: inviteRespondAction,
  },
]
