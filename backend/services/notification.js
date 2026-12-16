import { randomUUID } from 'node:crypto';
import DbNotification from '../models/notification.js';
import DbUser from '../models/user.js';
import DbEvent from '../models/event.js';
import { DirectInvite } from '../models/invite.js';
import InviteStatuses from '../models/inviteStatuses.js';
import { DbCalendar, DbCalendarPreferences } from '../models/calendar.js';
import ModelNames from '../models/modelNames.js';
import NotificationTypes from '../models/notificationTypes.js';
import logger from '../utils/logger.js';

function calendarMemberIds(calendar) {
    return [calendar.owner, ...calendar.members.map(member => member.user)];
}

function occurrenceAttendeeIds(source) {
    const entries = source.occurrence_attendees ?? [];
    const scoped = source.occurrence_start_at
        ? entries.filter(entry => new Date(entry.occurrence_start_at).getTime() === new Date(source.occurrence_start_at).getTime())
        : entries;
    return scoped.map(entry => entry.user);
}

export async function resolveRecipients(type, source, calendar, users) {
    if (!users) {
        switch (type) {
            case NotificationTypes.InviteReceived:
            case NotificationTypes.InviteRevoked: {
                const email = source.invited_email?.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                const user = source.invited_user || (email && (await DbUser.findOne({
                    email: new RegExp(`^${email}$`, 'i'),
                }))?._id);
                users = [user];
                break;
            }
            case NotificationTypes.InviteAccepted:
            case NotificationTypes.InviteDeclined:
                users = [source.created_by];
                break;
            case NotificationTypes.MemberJoined:
                users = [calendar.owner];
                break;
            case NotificationTypes.CalendarArchived:
            case NotificationTypes.CalendarDeleted:
                users = calendar.members.map(member => member.user);
                break;
            case NotificationTypes.ReminderDue:
                users = [source.author];
                break;
            case NotificationTypes.EventUpcoming:
            case NotificationTypes.EventCancelled:
                users = [...calendarMemberIds(calendar), ...(source.attendees || []), ...occurrenceAttendeeIds(source)];
                break;
            default:
                users = [...calendarMemberIds(calendar), source.author, ...(source.attendees || []), ...occurrenceAttendeeIds(source)];
        }
    }

    const ids = [...new Set(users.filter(Boolean).map(user => user.toString()))];
    if (!ids.length) return [];

    const muted = await DbCalendarPreferences.find({ calendar: calendar._id, user: { $in: ids }, is_muted: true });
    const mutedIds = new Set(muted.map(preference => preference.user.toString()));
    return ids.filter(id => !mutedIds.has(id));
}

async function getInviteEventPayload(source) {
    if (!source.event) return {};
    const eventId = source.event._id ?? source.event;
    const event = source.event.title ? source.event : await DbEvent.findById(eventId).select('title is_all_day');
    return {
        event: eventId,
        ...(event ? { event_title: event.title, is_all_day: Boolean(event.is_all_day) } : {}),
        ...(source.occurrence_start_at ? { occurrence_start_at: source.occurrence_start_at } : {}),
    };
}

export async function createNotifications(type, source, { calendar, actor, users, payload = {}, key } = {}) {
    calendar ??= await DbCalendar.findById(source.calendar);
    if (!calendar) return;

    const recipients = await resolveRecipients(type, source, calendar, users);
    if (!recipients.length) return;
    const ref_type = type.startsWith('invite_') ? ModelNames.Invite
        : type.startsWith('event_') || type === NotificationTypes.ReminderDue ? ModelNames.Event : ModelNames.Calendar;
    const ref = ref_type === ModelNames.Calendar ? calendar._id : source._id;
    key ??= type.startsWith('invite_') ? `${type}:${source._id}` : randomUUID();

    const invitePayload = type.startsWith('invite_') ? await getInviteEventPayload(source) : {};

    const memberName = payload.member
        ? (await DbUser.findById(payload.member).select('display_name'))?.display_name
        : undefined;

    for (const user of recipients) {
        if (actor && user === actor.toString()) continue;
        await DbNotification.updateOne({ user, key }, {
            $setOnInsert: {
                user, key, calendar: calendar._id, type, ref_type, ref, actor,
                payload: {
                    calendar_title: calendar.title, title: source.title,
                    ...invitePayload, ...payload, ...(memberName ? { member_name: memberName } : {}),
                },
                read_at: null,
                created_at: new Date(),
            },
        }, { upsert: true });
    }
}

export async function notify(type, source, options) {
    try {
        await createNotifications(type, source, options);
    } catch (err) {
        logger.error({ err, type, sourceId: source._id }, 'Failed to create notification');
    }
}

export async function notifyPendingInvites(user) {
    try {
        const email = new RegExp(`^${user.email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
        const invites = await DirectInvite.find({
            status: InviteStatuses.Pending,
            $and: [
                { $or: [{ invited_user: user._id }, { invited_user: null, invited_email: email }] },
                { $or: [{ expires_at: null }, { expires_at: { $gt: new Date() } }] },
            ],
        }).populate('event', 'title is_all_day');
        for (const invite of invites) {
            await createNotifications(NotificationTypes.InviteReceived, invite, { actor: invite.created_by, users: [user._id] });
        }
    } catch (err) {
        logger.error({ err, userId: user._id }, 'Failed to create pending invite notifications');
    }
}

export async function markInviteNotificationsResponded(userId, inviteIds, response) {
    try {
        const filter = {
            user: userId,
            type: NotificationTypes.InviteReceived,
            ref_type: ModelNames.Invite,
            ref: { $in: inviteIds },
        };
        await DbNotification.updateMany(filter, [{
            $set: { 'payload.response': response, read_at: { $ifNull: ['$read_at', new Date()] } },
        }], { updatePipeline: true });
    } catch (err) {
        logger.error({ err, userId, inviteIds }, 'Failed to mark invite notifications as responded');
    }
}

export async function reconcileInviteNotifications(userId) {
    try {
        const stale = await DbNotification.find({
            user: userId,
            type: NotificationTypes.InviteReceived,
            ref_type: ModelNames.Invite,
            read_at: null,
        }).select('ref').limit(200).lean();
        if (!stale.length) return;

        const answered = await DirectInvite.find({
            _id: { $in: stale.map(notification => notification.ref) },
            status: { $in: [InviteStatuses.Accepted, InviteStatuses.Declined] },
        }).select('status').lean();
        for (const response of [InviteStatuses.Accepted, InviteStatuses.Declined]) {
            const ids = answered.filter(invite => invite.status === response).map(invite => invite._id);
            if (ids.length) await markInviteNotificationsResponded(userId, ids, response);
        }
    } catch (err) {
        logger.error({ err, userId }, 'Failed to reconcile invite notifications');
    }
}
