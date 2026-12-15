import { isRouteErrorResponse } from 'react-router'
import { NetworkError } from '../../shared/api/index.js'
import { APP_ROUTE_NOT_FOUND_STATUS, ROUTE_ERROR_KINDS } from './appLayout.constants.js'

export const toRouteErrorKind = (error) => {
  const status = isRouteErrorResponse(error) ? error.status : error?.status

  if (status === APP_ROUTE_NOT_FOUND_STATUS) return ROUTE_ERROR_KINDS.notFound
  if (error instanceof NetworkError) return ROUTE_ERROR_KINDS.network

  return ROUTE_ERROR_KINDS.unknown
}
