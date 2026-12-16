import DbNotification from '../models/notification.js';
import { NotFoundError } from '../utils/error.js';
import { reconcileInviteNotifications } from '../services/notification.js';

export default class NotificationController {
    static async getAll(req, res) {
        await reconcileInviteNotifications(req.user.id);

        const { page, limit, skip } = req.pagination;
        const { calendar, is_read, type } = req.validatedQuery;
        const filter = { user: req.user.id };
        if (calendar !== undefined) filter.calendar = calendar;
        if (is_read !== undefined) filter.read_at = is_read ? { $ne: null } : null;
        if (type !== undefined) filter.type = type;

        const [notifications, total] = await DbNotification.findAndCount(filter, null, {
            sort: { created_at: -1, _id: -1 },
            skip,
            limit,
            populate: { path: 'actor', select: 'display_name' },
        });

        res.json({ data: notifications, page, limit, total, total_pages: Math.ceil(total / limit) });
    }

    static async read(req, res) {
        const notification = await DbNotification.findOne({ _id: req.params.id, user: req.user.id });
        if (!notification) throw new NotFoundError('Notification not found.');

        await DbNotification.updateOne({ _id: notification._id, user: req.user.id, read_at: null }, {
            $set: { read_at: new Date() },
        });
        res.status(204).end();
    }

    static async readAll(req, res) {
        await DbNotification.updateMany({ user: req.user.id, read_at: null }, {
            $set: { read_at: new Date() },
        });
        res.status(204).end();
    }
}
