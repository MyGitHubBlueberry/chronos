export const toCalendarPayload = (values) =>
  Object.fromEntries(
    Object.entries({ title: values.title?.trim(), description: values.description?.trim(), color: values.color }).filter(
      ([, value]) => value !== undefined && value !== null,
    ),
  )
