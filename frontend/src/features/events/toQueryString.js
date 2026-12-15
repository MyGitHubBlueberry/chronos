export const toQueryString = (entries) => {
  const present = Object.entries(entries).filter(([, value]) => value !== undefined && value !== null && value !== '')

  return present.length === 0 ? '' : `?${new URLSearchParams(present)}`
}
