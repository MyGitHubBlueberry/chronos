import { CLIENT_ERROR_MAX_STATUS, CLIENT_ERROR_MIN_STATUS, QUERY_MAX_RETRIES } from './queryClient.constants.js'

const isClientError = (error) => error?.status >= CLIENT_ERROR_MIN_STATUS && error.status < CLIENT_ERROR_MAX_STATUS

export const shouldRetryQuery = (failureCount, error) => !isClientError(error) && failureCount < QUERY_MAX_RETRIES
