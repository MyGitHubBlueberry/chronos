import { useSuspenseQuery } from '@tanstack/react-query'
import { calendarsQueryOptions } from './calendarsQueryOptions.js'

export const useCalendars = () => useSuspenseQuery(calendarsQueryOptions()).data
