export const applyTaskDone = (events, eventKey, isDone) =>
  events?.map((event) => (event.key === eventKey ? { ...event, isDone } : event))
