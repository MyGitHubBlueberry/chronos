import DbHolidayCache from './../models/holidayCache.js';

export async function GetHolidays({ country_code, year }) {
    DbHolidayCache.findOne({ country_code, year });
    //fetch the holidays from  https://openworkdays.com/api/
    //if not in the cache
}
