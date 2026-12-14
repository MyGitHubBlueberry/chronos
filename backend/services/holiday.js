import { ServerError } from '../utils/error.js';
import DbHolidayCache from './../models/holidayCache.js';

export async function getHolidays({ country_code, year }) {
    let holidays = await DbHolidayCache.findOne({ country_code, year });

    if (holidays) return holidays.holidays;
    // todo:        move url below into constant (or .env), so API can be replacable easier on prod
    await fetch(URL.parse(`https://openworkdays.com/api/v1/${country_code}/${year}`))
        .then(async res => {
            if (!res.ok) return;
            holidays = (await res.json()).holidays;
            await new DbHolidayCache({
                country_code,
                year,
                holidays
            }).save();
        }).catch(_err => {
            //todo: log error
        });
    return holidays;
}
