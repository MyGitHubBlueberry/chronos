export const getDaysInMonth = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate()
