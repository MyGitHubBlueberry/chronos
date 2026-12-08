import DbEvent from '../models/event.js';
import { ForbiddenError, NotFoundError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';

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
            create: 'can_create_events',
            update: 'can_edit_events',
            delete: 'can_delete_events',
        }[action];

        if (!isOwner && !(member && ((action !== 'create' && isAuthor) || member.permissions[permission]))) {
            throw new ForbiddenError(ERROR_MESSAGES.INSUFFICIENT_PRIVILEGES);
        }

        next();
    };
}
