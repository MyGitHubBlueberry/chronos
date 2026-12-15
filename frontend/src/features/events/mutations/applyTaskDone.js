export const applyTaskDone = (events, eventId, isDone) =>
  events?.map((event) => (event.id === eventId ? { ...event, isDone } : event))
