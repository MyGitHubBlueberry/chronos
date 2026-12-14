import pkg from 'rrule';
const { RRule } = pkg;

import RecurrenceFrequencies from '../models/recurrenceFrequencies.js';
import RecurrenceModes from '../models/recurrenceModes.js';
import RecurrenceEndModes from '../models/recurrenceEndModes.js';
import RecurrenceOrdinals from '../models/recurrenceOrdinals.js';

const RRULE_FREQUENCY = {
  [RecurrenceFrequencies.Daily]: RRule.DAILY,
  [RecurrenceFrequencies.Weekly]: RRule.WEEKLY,
  [RecurrenceFrequencies.Monthly]: RRule.MONTHLY,
  [RecurrenceFrequencies.Yearly]: RRule.YEARLY,
};

const RRULE_WEEKDAYS = [RRule.SU, RRule.MO, RRule.TU, RRule.WE, RRule.TH, RRule.FR, RRule.SA];

const RRULE_ORDINAL = {
  [RecurrenceOrdinals.First]: 1,
  [RecurrenceOrdinals.Second]: 2,
  [RecurrenceOrdinals.Third]: 3,
  [RecurrenceOrdinals.Fourth]: 4,
  [RecurrenceOrdinals.Fifth]: 5,
  [RecurrenceOrdinals.Last]: -1,
};

function toRRuleOptions(recurrence, dtstart) {
  const options = {
    freq: RRULE_FREQUENCY[recurrence.frequency],
    interval: recurrence.interval ?? 1,
    dtstart,
  };

  if (recurrence.frequency === RecurrenceFrequencies.Weekly) {
    options.byweekday = recurrence.weekly.days_of_week.map(day => RRULE_WEEKDAYS[day]);
  }

  if (recurrence.frequency === RecurrenceFrequencies.Monthly) {
    const { monthly } = recurrence;
    if (monthly.mode === RecurrenceModes.DayOfMonth) {
      options.bymonthday = monthly.is_last_day_of_month ? -1 : monthly.day_of_month;
    } else {
      const nth = RRULE_ORDINAL[monthly.ordinal];
      options.byweekday = monthly.days_of_week.map(day => RRULE_WEEKDAYS[day].nth(nth));
    }
  }

  if (recurrence.frequency === RecurrenceFrequencies.Yearly) {
    const { yearly } = recurrence;
    options.bymonth = yearly.month;
    if (yearly.mode === RecurrenceModes.Date) {
      options.bymonthday = yearly.day_of_month;
    } else {
      const nth = RRULE_ORDINAL[yearly.ordinal];
      options.byweekday = yearly.days_of_week.map(day => RRULE_WEEKDAYS[day].nth(nth));
    }
  }

  if (recurrence.end?.mode === RecurrenceEndModes.Count) options.count = recurrence.end.count;
  if (recurrence.end?.mode === RecurrenceEndModes.Until) options.until = recurrence.end.until_at;

  return options;
}

export function applyModification(occurrence, modification) {
  if (!modification) return occurrence;

  const data = { ...occurrence };
  if (modification.start_at) {
    data.start_at = modification.start_at;
    if (data.end_at) {
      data.end_at = new Date(data.end_at.getTime() + data.start_at.getTime() - occurrence.start_at.getTime());
    }
  }
  for (const field of ['title', 'description', 'end_at', 'color', 'category', 'is_cancelled']) {
    if (modification[field] !== undefined) data[field] = modification[field];
  }
  return data;
}

export function resolveOccurrence(event, occurrence_start_at) {
  return expandOccurrences(event, occurrence_start_at, new Date(occurrence_start_at.getTime() + 1))
    .find(occurrence => occurrence.occurrence_start_at.getTime() === occurrence_start_at.getTime()) ?? null;
}

export function expandOccurrences(event, from, to, modifications = []) {
  const { recurrence, start_at, end_at } = event;
  if (!recurrence) return [];

  const durationMs = end_at ? end_at.getTime() - start_at.getTime() : 0;
  const rule = new RRule(toRRuleOptions(recurrence, start_at));

  const windowStart = new Date(from.getTime() - durationMs);
  const starts = rule.between(windowStart, to, true);
  const overrides = new Map(modifications.map(modification => [modification.occurrence_start_at.getTime(), modification]));

  for (const modification of modifications) {
    const original = modification.occurrence_start_at;
    if (starts.some(start => start.getTime() === original.getTime())) continue;
    if (rule.between(original, original, true).length) starts.push(original);
  }

  return starts
    .map(occurrenceStart => ({
      occurrence_start_at: occurrenceStart,
      start_at: occurrenceStart,
      end_at: end_at ? new Date(occurrenceStart.getTime() + durationMs) : undefined,
    }))
    .map(occurrence => applyModification(occurrence, overrides.get(occurrence.occurrence_start_at.getTime())))
    .filter(occurrence => !occurrence.is_cancelled && occurrence.start_at < to
      && (occurrence.end_at ? occurrence.end_at > from : occurrence.start_at >= from))
    .sort((a, b) => a.start_at - b.start_at);
}
