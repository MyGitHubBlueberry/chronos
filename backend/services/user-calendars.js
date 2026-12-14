import { DbCalendar } from '../models/calendar.js';
import DbEvent, { Arrangement } from '../models/event.js';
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

export async function loadUserHolidays(user, calendar) {
    const holidays = await getHolidays({ country_code: user.country_code, year: new Date().getUTCFullYear() });
    if (!Array.isArray(holidays)) throw new Error('Holiday dates are unavailable.');
    if (!holidays.length) return;

    await DbEvent.init();
    await Arrangement.bulkWrite(holidays.map(holiday => {
        const start_at = new Date(holiday.date);
        return {
            updateOne: {
                filter: { calendar: calendar._id, start_at, title: holiday.name },
                update: {
                    $set: { holiday_key: `${start_at.toISOString()}:${holiday.name}` },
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
