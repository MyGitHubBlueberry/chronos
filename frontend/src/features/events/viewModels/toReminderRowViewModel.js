export const toReminderRowViewModel = (raw) => ({
  id: raw._id,
  offset: raw.offset,
  offsetUnit: raw.offset_unit,
  relatedOccurrenceStart: raw.related_occurrence_start_at ?? null,
})
