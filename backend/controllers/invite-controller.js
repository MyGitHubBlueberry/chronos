import DbInvite, { DirectInvite, JoinLink } from '../models/invite.js';
import DbEvent from '../models/event.js';
import DbUser from '../models/user.js';
import { DbCalendar } from '../models/calendar.js';
import InviteStatuses from '../models/inviteStatuses.js';
import CalendarPermissions from '../models/calendarPermissions.js';
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';
import { hashToken } from '../utils/hasher.js';
import getInviteStatusFilter from '../utils/invite-filter.js';
import { getInviteeFilter } from '../utils/invitee-filter.js';
import { markInviteNotificationsResponded, notify } from '../services/notification.js';
import logger from '../utils/logger.js';
import NotificationTypes from '../models/notificationTypes.js';
import { addOccurrenceAttendee, ensureOccurrenceAvailable, releaseOccurrenceAttendance } from '../services/occurrence-attendance.js';

async function getLiveInvite(token) {
    const token_hash = hashToken(token);
    const invite = await DbInvite.findOne({ token_hash });
    if (!invite) throw new NotFoundError(ERROR_MESSAGES.MISSING_INVITE);

    if (invite.status && invite.status !== InviteStatuses.Pending) {
        throw new BadRequestError(`Invite is ${invite.status}.`);
    }

    if (invite.expires_at && invite.expires_at < new Date()) {
        if (invite.status) {
            invite.status = InviteStatuses.Expired;
            await invite.save();
        }
        throw new BadRequestError(ERROR_MESSAGES.INVITE_EXPIRED);
    }

    return invite;
}

async function checkExpiration(invite) {
    if (invite.status === InviteStatuses.Expired ||
        (invite.status === InviteStatuses.Pending && invite.expires_at && invite.expires_at <= new Date())) {
        await DirectInvite.updateOne(
            { _id: invite._id, status: InviteStatuses.Pending },
            { $set: { status: InviteStatuses.Expired } },
        );
        throw new ConflictError(ERROR_MESSAGES.INVITE_EXPIRED);
    }
}

async function resolveSiblingInvites(invite, userId, status) {
    const user = await DbUser.findById(userId).select('email is_email_confirmed');
    const coversWholeCalendar = !invite.event && status === InviteStatuses.Accepted;
    const coversAllDates = Boolean(invite.event) && !invite.occurrence_start_at && status === InviteStatuses.Accepted;
    const siblings = await DirectInvite.find({
        _id: { $ne: invite._id },
        calendar: invite.calendar,
        ...(coversWholeCalendar ? {} : {
            event: invite.event ?? null,
            ...(coversAllDates ? {} : { occurrence_start_at: invite.occurrence_start_at ?? null }),
        }),
        status: InviteStatuses.Pending,
        $and: [
            getInviteeFilter({ userId, email: user?.is_email_confirmed ? user.email : undefined }),
            { $or: [{ expires_at: null }, { expires_at: { $gt: new Date() } }] },
        ],
    }).select('_id');
    if (!siblings.length) return;

    const ids = siblings.map(sibling => sibling._id);
    await DirectInvite.updateMany(
        { _id: { $in: ids }, status: InviteStatuses.Pending },
        { $set: { status, invited_user: userId } },
    );
    await markInviteNotificationsResponded(userId, ids, status);
}

async function joinCalendarOrEvent(invite, userId) {
    await addToCalendarOrEvent(invite, userId);
    await resolveSiblingInvites(invite, userId, InviteStatuses.Accepted);
}

async function addToCalendarOrEvent(invite, userId) {
    if (invite.event) {
        if (invite.occurrence_start_at) return addOccurrenceAttendee(invite, userId);

        const result = await DbEvent.updateOne(
            { _id: invite.event, calendar: invite.calendar },
            { $addToSet: { attendees: userId } },
        );
        if (!result.matchedCount) throw new NotFoundError(ERROR_MESSAGES.MISSING_EVENT);
        await releaseOccurrenceAttendance(invite.event, userId);
        return;
    }

    const result = await DbCalendar.updateOne({
        _id: invite.calendar,
        owner: { $ne: userId },
        'members.user': { $ne: userId },
        is_archived: false,
        is_holiday: false,
        is_default: false,
    }, {
        $push: { members: { user: userId, permissions: { [CalendarPermissions.CanCreateEvents]: true } } },
    }, { runValidators: true });

    if (!await DbCalendar.exists({ _id: invite.calendar, is_archived: false, is_holiday: false, is_default: false })) {
        throw new ConflictError('Calendar is no longer available.');
    }
    if (result.modifiedCount) {
        await notify(NotificationTypes.MemberJoined, invite, {
            actor: userId, payload: { member: userId },
        });
    }
}

export default class InviteController {
    static async preview(req, res) {
        const invite = await DbInvite.findOne({ token_hash: hashToken(req.params.token) });
        if (!invite) throw new NotFoundError(ERROR_MESSAGES.MISSING_INVITE);

        const populatePaths = [
            { path: 'calendar', select: 'title' },
            { path: 'created_by', select: 'display_name' },
        ];
        if (invite.event) populatePaths.push({ path: 'event', select: 'title is_all_day' });
        await invite.populate(populatePaths);

        const { invited_email, invited_user, ...publicFields } = invite.getPublicFields();
        res.json(publicFields);
    }

    static async acceptJoinLink(req, res) {
        const token_hash = hashToken(req.params.token);
        const joinLink = await JoinLink.findOne({ token_hash });
        if (!joinLink) throw new NotFoundError(ERROR_MESSAGES.MISSING_INVITE);

        if (joinLink.expires_at < new Date()) {
            throw new BadRequestError(ERROR_MESSAGES.INVITE_EXPIRED);
        }

        await joinCalendarOrEvent(joinLink, req.user.id);

        res.json(joinLink.getPublicFields());
    }

    static async getAll(req, res) {
        const { page, limit, skip } = req.pagination;
        const filter = { $and: [req.inviteRecipientFilter, getInviteStatusFilter(req.validatedQuery.status)] };
        const [invites, total] = await DirectInvite.findAndCount(filter, null, {
            sort: { created_at: -1, _id: -1 },
            skip,
            limit,
        });
        res.json({ data: invites.map(invite => invite.getPublicFields()), page, limit, total, total_pages: Math.ceil(total / limit) });
    }

    static async get(req, res) {
        res.json(req.invite.getPublicFields());
    }

    static async accept(req, res) {
        let invite = req.invite;
        if (invite.status === InviteStatuses.Accepted) {
            await markInviteNotificationsResponded(req.inviteRecipient._id, [invite._id], InviteStatuses.Accepted);
            await notify(NotificationTypes.InviteAccepted, invite, { actor: req.user.id });
            return res.json({ ...invite.getPublicFields(), already_responded: true });
        }
        if (invite.occurrence_start_at && invite.status !== InviteStatuses.Declined) await ensureOccurrenceAvailable(invite);
        await checkExpiration(invite);
        if (![InviteStatuses.Pending, InviteStatuses.Accepting].includes(invite.status)) {
            throw new ConflictError('Invitation is already declined.');
        }

        const calendar = await DbCalendar.findById(invite.calendar);
        if (!calendar) throw new NotFoundError(ERROR_MESSAGES.MISSING_CALENDAR);
        if (calendar.is_holiday || calendar.is_archived || calendar.is_default) {
            throw new ForbiddenError('Cannot join holiday or archived calendars.');
        }
        const inviter = calendar.members.find(member => member.user.equals(invite.created_by));
        if (!calendar.owner.equals(invite.created_by) && !inviter?.permissions[CalendarPermissions.CanInviteUsers]) {
            throw new ForbiddenError('The sender can no longer invite users to this calendar.');
        }
        if (invite.event && !await DbEvent.exists({ _id: invite.event, calendar: invite.calendar })) {
            throw new NotFoundError(ERROR_MESSAGES.MISSING_EVENT);
        }

        if (invite.status === InviteStatuses.Pending) {
            const claimed = await DirectInvite.findOneAndUpdate({
                _id: invite._id,
                status: InviteStatuses.Pending,
                $or: [{ expires_at: null }, { expires_at: { $gt: new Date() } }],
            }, { $set: { status: InviteStatuses.Accepting } }, { new: true });

            invite = claimed ?? await DirectInvite.findById(invite._id);
            if (!invite) throw new NotFoundError(ERROR_MESSAGES.MISSING_INVITE);
            if (invite.status === InviteStatuses.Accepted) {
                await markInviteNotificationsResponded(req.inviteRecipient._id, [invite._id], InviteStatuses.Accepted);
                await notify(NotificationTypes.InviteAccepted, invite, { calendar, actor: req.user.id });
                return res.json({ ...invite.getPublicFields(), already_responded: true });
            }
            if (invite.status !== InviteStatuses.Accepting) throw new ConflictError(ERROR_MESSAGES.INVITE_NOT_PENDING);
        }

        await joinCalendarOrEvent(invite, req.inviteRecipient._id);

        invite = await DirectInvite.findOneAndUpdate({
            _id: invite._id,
            status: { $in: [InviteStatuses.Accepting, InviteStatuses.Accepted] },
        }, {
            $set: { status: InviteStatuses.Accepted, invited_user: req.inviteRecipient._id },
        }, { new: true });
        if (!invite) throw new ConflictError('Invitation is no longer available.');
        await markInviteNotificationsResponded(req.inviteRecipient._id, [invite._id], InviteStatuses.Accepted);
        await notify(NotificationTypes.InviteAccepted, invite, { calendar, actor: req.user.id });
        res.json(invite.getPublicFields());
    }

    static async decline(req, res) {
        if (req.invite.status === InviteStatuses.Declined) {
            await markInviteNotificationsResponded(req.inviteRecipient._id, [req.invite._id], InviteStatuses.Declined);
            await notify(NotificationTypes.InviteDeclined, req.invite, { actor: req.user.id });
            return res.json({ ...req.invite.getPublicFields(), already_responded: true });
        }
        await checkExpiration(req.invite);
        const invite = await DirectInvite.findOneAndUpdate({
            _id: req.invite._id,
            status: InviteStatuses.Pending,
            $or: [{ expires_at: null }, { expires_at: { $gt: new Date() } }],
        }, { $set: { status: InviteStatuses.Declined } }, { new: true });
        if (!invite) throw new ConflictError(ERROR_MESSAGES.INVITE_NOT_PENDING);
        try {
            await resolveSiblingInvites(invite, req.inviteRecipient._id, InviteStatuses.Declined);
        } catch (err) {
            logger.error({ err, inviteId: invite._id }, 'Failed to resolve sibling invites');
        }
        await markInviteNotificationsResponded(req.inviteRecipient._id, [invite._id], InviteStatuses.Declined);
        await notify(NotificationTypes.InviteDeclined, invite, { actor: req.user.id });
        res.json(invite.getPublicFields());
    }
}
