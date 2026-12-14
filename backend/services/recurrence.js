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

// Expands a recurring event's rule into concrete occurrence {start_at, end_at} pairs
// overlapping [from, to).
//
// Does not account for EventModification overrides/cancellations.
export function expandOccurrences(event, from, to) {
  const { recurrence, start_at, end_at } = event;
  if (!recurrence) return [];

  const durationMs = end_at ? end_at.getTime() - start_at.getTime() : 0;
  const rule = new RRule(toRRuleOptions(recurrence, start_at));

  // widen the lower bound so a long occurrence starting before `from` but overlapping into it isn't missed
  const windowStart = new Date(from.getTime() - durationMs);
  const starts = rule.between(windowStart, to, true);

  return starts
    .map(occurrenceStart => ({
      occurrence_start_at: occurrenceStart,
      start_at: occurrenceStart,
      end_at: end_at ? new Date(occurrenceStart.getTime() + durationMs) : undefined,
    }))
    .filter(occurrence => occurrence.start_at < to
      && (occurrence.end_at ? occurrence.end_at > from : occurrence.start_at >= from));
}
