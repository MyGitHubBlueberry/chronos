export const lastMomentOf = (event) =>
  event.end && event.end > event.start ? new Date(event.end.getTime() - 1) : event.start
