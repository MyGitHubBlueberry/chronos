import { FIRST_PAGE } from './eventsApi.constants.js'

export const fetchAllPages = async (fetchPage) => {
  const first = await fetchPage(FIRST_PAGE)
  const remainingPages = Array.from({ length: Math.max(first.total_pages - FIRST_PAGE, 0) }, (_, index) => FIRST_PAGE + 1 + index)
  const rest = await Promise.all(remainingPages.map(fetchPage))

  return [first, ...rest].flatMap((envelope) => envelope.data)
}
