import { DbCalendar } from '../models/calendar.js';
import { NotFoundError, ForbiddenError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';

async function loadCalendar(req) {
    const calendar = await DbCalendar.findById(req.params.id);
    if (!calendar) throw new NotFoundError(ERROR_MESSAGES.MISSING_CALENDAR);
    return calendar;
}

export function assertCalendarMutable(calendar) {
    if (calendar.is_holiday || calendar.is_archived) {
        throw new ForbiddenError('Cannot modify a holiday or archived calendar.');
    }
}

export function isOwnerOrHasPermission(calendar, userId, permission) {
    if (calendar.owner.equals(userId)) return true;
    const member = calendar.members.find(m => m.user.equals(userId));
    return permission ? !!member?.permissions[permission] : !!member;
}

export function authorizeCalendar(permission) {
    return async function (req, res, next) {
        const calendar = await loadCalendar(req);
        if (!isOwnerOrHasPermission(calendar, req.user.id, permission)) {
            throw new ForbiddenError(ERROR_MESSAGES.INSUFFICIENT_PRIVILEGES);
        }
        req.calendar = calendar;
        next();
    };
}

export function authorizeSelf(paramName = 'member_id') {
    return async function (req, res, next) {
        if (req.params[paramName] !== req.user.id) {
            throw new ForbiddenError(ERROR_MESSAGES.INSUFFICIENT_PRIVILEGES);
        }
        req.calendar = await loadCalendar(req);
        next();
    };
}

export function authorizeCalendarOwner() {
    return async function (req, res, next) {
        const calendar = await loadCalendar(req);
        if (!calendar.owner.equals(req.user.id)) {
            throw new ForbiddenError(ERROR_MESSAGES.INSUFFICIENT_PRIVILEGES);
        }
        req.calendar = calendar;
        next();
    };
}
