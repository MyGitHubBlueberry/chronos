export const shouldRevalidateCalendars = ({ currentUrl, nextUrl, formMethod, defaultShouldRevalidate }) => {
  const isSearchOnlyChange =
    !formMethod && currentUrl.pathname === nextUrl.pathname && currentUrl.search !== nextUrl.search

  return isSearchOnlyChange ? false : defaultShouldRevalidate
}
