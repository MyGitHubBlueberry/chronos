import { DbCalendar } from '../models/calendar.js';
import DbEvent, { Arrangement } from '../models/event.js';
import DbEventModification from '../models/eventModification.js';
import { getHolidays } from './holiday.js';

async function ensureCalendar(owner, data) {
    const filter = { owner, ...(data.is_default ? { is_default: true } : { is_holiday: true }) };

    try {
        return await DbCalendar.findOneAndUpdate(filter, { $setOnInsert: data }, { new: true, upsert: true });
    } catch (err) {
        if (err.code !== 11000) throw err;
        const calendar = await DbCalendar.findOne(filter);
        if (!calendar) throw err;
        return calendar;
    }
}

export async function ensureUserCalendars(user) {
    await DbCalendar.init();
    await ensureCalendar(user._id, {
        title: 'Calendar',
        description: 'Your default calendar.',
        is_default: true,
    });
    return ensureCalendar(user._id, {
        title: 'Holiday Calendar',
        description: 'This calendar contains holidays',
        is_holiday: true,
    });
}

function holidayKey(holiday) {
    return `${new Date(holiday.date).toISOString()}:${holiday.name}`;
}

async function fetchUserHolidays(user) {
    if (!user.country_code) return [];

    const holidays = await getHolidays({ country_code: user.country_code, year: new Date().getUTCFullYear() });
    if (!Array.isArray(holidays)) throw new Error('Holiday dates are unavailable.');
    return holidays;
}

async function upsertHolidays(user, calendar, holidays) {
    if (!holidays.length) return;

    await DbEvent.init();
    await Arrangement.bulkWrite(holidays.map(holiday => {
        const start_at = new Date(holiday.date);
        return {
            updateOne: {
                filter: { calendar: calendar._id, start_at, title: holiday.name },
                update: {
                    $set: { holiday_key: holidayKey(holiday) },
                    $setOnInsert: {
                        author: user._id,
                        is_all_day: true,
                        end_at: new Date(start_at.getTime() + 86400000),
                        duration_minutes: 1440,
                    },
                },
                upsert: true,
            },
        };
    }), { ordered: false });
}

export async function loadUserHolidays(user, calendar) {
    await upsertHolidays(user, calendar, await fetchUserHolidays(user));
}

export async function reloadUserHolidays(user) {
    const calendar = await ensureUserCalendars(user);
    const holidays = await fetchUserHolidays(user);

    await upsertHolidays(user, calendar, holidays);

    const staleEvents = await DbEvent.find({
        calendar: calendar._id,
        holiday_key: { $type: 'string', $nin: holidays.map(holidayKey) },
    }, '_id');
    const staleIds = staleEvents.map(event => event._id);

    await DbEventModification.deleteMany({ event: { $in: staleIds } });
    await DbEvent.deleteMany({ _id: { $in: staleIds } });
}
