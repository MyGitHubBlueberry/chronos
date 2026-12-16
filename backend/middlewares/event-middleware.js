import DbEvent from '../models/event.js';
import { DbCalendar } from '../models/calendar.js';
import { ForbiddenError, NotFoundError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';
import CalendarPermissions from '../models/calendarPermissions.js';

export function authorizeEvent(action = 'read') {
    return async function(req, res, next) {
        if (action !== 'create') {
            req.event = await DbEvent.findOne({ _id: req.params.event_id, calendar: req.calendar._id });
            if (!req.event) throw new NotFoundError(ERROR_MESSAGES.MISSING_EVENT);
        }

        if (action === 'read') return next();

        if (req.calendar.is_holiday || req.calendar.is_archived) {
            throw new ForbiddenError('Events in holiday or archived calendars cannot be changed.');
        }

        const isOwner = req.calendar.owner.equals(req.user.id);
        const member = req.calendar.members.find(item => item.user.equals(req.user.id));
        const isAuthor = req.event?.author.equals(req.user.id);
        const permission = {
            create: CalendarPermissions.CanCreateEvents,
            update: CalendarPermissions.CanEditEvents,
            delete: CalendarPermissions.CanDeleteEvents,
        }[action];

        if (!isOwner && !(member && ((action !== 'create' && isAuthor) || member.permissions[permission]))) {
            throw new ForbiddenError(ERROR_MESSAGES.INSUFFICIENT_PRIVILEGES);
        }

        next();
    };
}

export async function authorizeEventRead(req, res, next) {
    const calendar = await DbCalendar.findById(req.params.id);
    if (!calendar) throw new NotFoundError(ERROR_MESSAGES.MISSING_CALENDAR);
    const event = await DbEvent.findOne({ _id: req.params.event_id, calendar: calendar._id });
    if (!event) throw new NotFoundError(ERROR_MESSAGES.MISSING_EVENT);

    const occurrenceDates = event.occurrence_attendees
        .filter(entry => entry.user.equals(req.user.id))
        .map(entry => entry.occurrence_start_at);
    const hasFullAccess = calendar.owner.equals(req.user.id)
        || calendar.members.some(member => member.user.equals(req.user.id))
        || event.attendees.some(user => user.equals(req.user.id));
    if (!hasFullAccess && !occurrenceDates.length) throw new ForbiddenError(ERROR_MESSAGES.INSUFFICIENT_PRIVILEGES);
    if (!hasFullAccess) req.occurrenceDates = occurrenceDates;

    req.calendar = calendar;
    req.event = event;
    next();
}
