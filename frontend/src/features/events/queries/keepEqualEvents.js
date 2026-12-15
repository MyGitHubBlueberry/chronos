const isSameEvent = (previous, next) => JSON.stringify(previous) === JSON.stringify(next)

export const keepEqualEvents = (previous, next) => {
  if (!Array.isArray(previous) || !Array.isArray(next)) return next

  const previousByKey = new Map(previous.map((event) => [event.key, event]))
  const shared = next.map((event) => {
    const earlier = previousByKey.get(event.key)

    return earlier !== undefined && isSameEvent(earlier, event) ? earlier : event
  })
  const isUnchanged = shared.length === previous.length && shared.every((event, index) => event === previous[index])

  return isUnchanged ? previous : shared
}
