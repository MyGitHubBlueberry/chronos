export const toCategoryPayload = (values) =>
  Object.fromEntries(
    Object.entries({ title: values.title?.trim(), color: values.color }).filter(([, value]) => value !== undefined && value !== null),
  )
