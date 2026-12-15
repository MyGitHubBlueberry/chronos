import { ServerError } from '../utils/error.js';
import DbHolidayCache from './../models/holidayCache.js';

const HOLIDAY_API_URL = process.env.HOLIDAY_API_URL || 'https://openworkdays.com/api/v1';
const HOLIDAY_FETCH_TIMEOUT_MS = 5000;

async function fetchHolidays({ country_code, year }) {
    const res = await fetch(URL.parse(`${HOLIDAY_API_URL}/${country_code.toLowerCase()}/${year}.json`), {
        signal: AbortSignal.timeout(HOLIDAY_FETCH_TIMEOUT_MS),
    });
    if (!res.ok) {
        throw new Error(`Holiday provider responded with status ${res.status}.`);
    }

    const { holidays } = await res.json();
    if (!Array.isArray(holidays)) {
        throw new Error('Holiday provider returned an unexpected payload.');
    }
    return holidays;
}

export async function getHolidays({ country_code, year }) {
    const cached = await DbHolidayCache.findOne({ country_code, year });
    if (cached) return cached.holidays;

    let holidays;
    try {
        holidays = await fetchHolidays({ country_code, year });
    } catch (err) {
        const reason = err.name === 'TimeoutError' ? `timed out after ${HOLIDAY_FETCH_TIMEOUT_MS}ms` : err.message;
        throw new Error(`Failed to fetch holidays for ${country_code} ${year}: ${reason}`, { cause: err });
    }

    await DbHolidayCache.updateOne(
        { country_code, year },
        { $setOnInsert: { holidays, fetched_at: new Date() } },
        { upsert: true }
    );
    return holidays;
}
