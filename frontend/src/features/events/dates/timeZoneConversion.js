const partsFormatterCache = new Map()

const partsFormatterFor = (timeZone) => {
  const cached = partsFormatterCache.get(timeZone)
  if (cached) return cached

  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
  partsFormatterCache.set(timeZone, formatter)

  return formatter
}

const zonedParts = (utcMillis, timeZone) =>
  Object.fromEntries(partsFormatterFor(timeZone).formatToParts(new Date(utcMillis)).map(({ type, value }) => [type, value]))

const zonedOffsetMs = (utcMillis, timeZone) => {
  const parts = zonedParts(utcMillis, timeZone)
  const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second)

  return asUtc - utcMillis
}

export const utcToZonedFloating = (date, timeZone) => {
  const parts = zonedParts(date.getTime(), timeZone)

  return new Date(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second, date.getMilliseconds())
}

export const zonedFloatingToUtc = (floatingDate, timeZone) => {
  const guess = Date.UTC(
    floatingDate.getFullYear(),
    floatingDate.getMonth(),
    floatingDate.getDate(),
    floatingDate.getHours(),
    floatingDate.getMinutes(),
    floatingDate.getSeconds(),
    floatingDate.getMilliseconds(),
  )
  const offset = zonedOffsetMs(guess, timeZone)
  const correction = zonedOffsetMs(guess - offset, timeZone)

  return new Date(guess - correction)
}
