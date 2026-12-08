import { DirectInvite } from '../models/invite.js';
import { DbCalendar } from '../models/calendar.js';
import DbEvent from '../models/event.js';
import { ConflictError, ForbiddenError, NotFoundError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';

async function checkExpiration(invite) {
    if (invite.status === 'expired' || (invite.status === 'pending' && invite.expires_at && invite.expires_at <= new Date())) {
        await DirectInvite.updateOne({ _id: invite._id, status: 'pending' }, { $set: { status: 'expired' } });
        throw new ConflictError('Invitation has expired.');
    }
}

export default class InviteController {
    static async getAll(req, res) {
        const { page, limit, skip } = req.pagination;
        const filter = req.inviteRecipientFilter;
        const [invites, total] = await Promise.all([
            DirectInvite.find(filter).sort({ created_at: -1, _id: -1 }).skip(skip).limit(limit),
            DirectInvite.countDocuments(filter),
        ]);
        res.json({ data: invites.map(invite => invite.getPublicFields()), page, limit, total, total_pages: Math.ceil(total / limit) });
    }

    static async get(req, res) {
        res.json(req.invite.getPublicFields());
    }

    static async accept(req, res) {
        let invite = req.invite;
        if (invite.status === 'accepted') return res.json(invite.getPublicFields());
        await checkExpiration(invite);
        if (!['pending', 'accepting'].includes(invite.status)) {
            throw new ConflictError('Invitation is already declined.');
        }

        const calendar = await DbCalendar.findById(invite.calendar);
        if (!calendar) throw new NotFoundError(ERROR_MESSAGES.MISSING_CALENDAR);
        if (calendar.is_holiday || calendar.is_archived) {
            throw new ForbiddenError('Cannot join holiday or archived calendars.');
        }
        const inviter = calendar.members.find(member => member.user.equals(invite.created_by));
        if (!calendar.owner.equals(invite.created_by) && !inviter?.permissions.can_invite_users) {
            throw new ForbiddenError('The sender can no longer invite users to this calendar.');
        }
        if (invite.event && !await DbEvent.exists({ _id: invite.event, calendar: invite.calendar })) {
            throw new NotFoundError(ERROR_MESSAGES.MISSING_EVENT);
        }

        if (invite.status === 'pending') {
            const claimed = await DirectInvite.findOneAndUpdate({
                _id: invite._id,
                status: 'pending',
                $or: [{ expires_at: null }, { expires_at: { $gt: new Date() } }],
            }, { $set: { status: 'accepting' } }, { new: true });

            invite = claimed ?? await DirectInvite.findById(invite._id);
            if (!invite) throw new NotFoundError(ERROR_MESSAGES.MISSING_INVITE);
            if (invite.status === 'accepted') return res.json(invite.getPublicFields());
            if (invite.status !== 'accepting') throw new ConflictError('Invitation is no longer pending.');
        }

        if (invite.event) {
            const result = await DbEvent.updateOne({ _id: invite.event, calendar: invite.calendar }, {
                $addToSet: { attendees: req.inviteRecipient._id },
            });
            if (!result.matchedCount) throw new NotFoundError(ERROR_MESSAGES.MISSING_EVENT);
        } else {
            await DbCalendar.updateOne({
                _id: invite.calendar,
                owner: { $ne: req.inviteRecipient._id },
                'members.user': { $ne: req.inviteRecipient._id },
                is_archived: false,
                is_holiday: false,
            }, {
                $push: { members: { user: req.inviteRecipient._id, permissions: { can_create_events: true } } },
            }, { runValidators: true });
            if (!await DbCalendar.exists({ _id: invite.calendar, is_archived: false, is_holiday: false })) {
                throw new ConflictError('Calendar is no longer available.');
            }
        }

        invite = await DirectInvite.findOneAndUpdate({ _id: invite._id, status: { $in: ['accepting', 'accepted'] } }, {
            $set: { status: 'accepted' },
        }, { new: true });
        if (!invite) throw new ConflictError('Invitation is no longer available.');
        res.json(invite.getPublicFields());
    }

    static async decline(req, res) {
        if (req.invite.status === 'declined') return res.json(req.invite.getPublicFields());
        await checkExpiration(req.invite);
        const invite = await DirectInvite.findOneAndUpdate({
            _id: req.invite._id,
            status: 'pending',
            $or: [{ expires_at: null }, { expires_at: { $gt: new Date() } }],
        }, { $set: { status: 'declined' } }, { new: true });
        if (!invite) throw new ConflictError('Invitation is no longer pending.');
        res.json(invite.getPublicFields());
    }
}
