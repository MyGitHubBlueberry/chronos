export const splitDateRange = (from, to, maxSpanMs) => {
  if (!from || !to) return [{ from, to }]

  const start = new Date(from).getTime()
  const end = new Date(to).getTime()
  const count = Math.max(1, Math.ceil((end - start) / maxSpanMs))

  return Array.from({ length: count }, (_, index) => ({
    from: new Date(start + index * maxSpanMs).toISOString(),
    to: new Date(Math.min(end, start + (index + 1) * maxSpanMs)).toISOString(),
  }))
}
