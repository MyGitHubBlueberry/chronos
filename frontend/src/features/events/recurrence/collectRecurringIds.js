export const collectRecurringIds = (events) => {
  const keysById = new Map()

  events.forEach((event) => {
    keysById.set(event.id, (keysById.get(event.id) ?? new Set()).add(event.key))
  })

  return new Set(
    events.filter((event) => event.isRecurring || keysById.get(event.id).size > 1).map((event) => event.id),
  )
}
