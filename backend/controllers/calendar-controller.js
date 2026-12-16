import mongoose from 'mongoose';
import { DbCalendar, DbCalendarPreferences } from '../models/calendar.js';
import { assertCalendarMutable } from '../middlewares/calendar-middleware.js';
import DbInvite, { DirectInvite, JoinLink } from '../models/invite.js';
import DbUser from '../models/user.js';
import DbEvent from '../models/event.js';
import InviteTypes from '../models/inviteTypes.js';
import InviteStatuses from '../models/inviteStatuses.js';
import { AppError, NotFoundError, ForbiddenError, BadRequestError, ConflictError } from '../utils/error.js';
import { ERROR_MESSAGES, ERROR_CODES } from '../utils/error-messages.js';
import { getInviteeFilter, matchEmail } from '../utils/invitee-filter.js';
import { hashToken, generateRandomToken } from '../utils/hasher.js';
import { sendMail, EMAIL_PRESETS } from '../services/mail.js';
import logger from '../utils/logger.js';
import getInviteStatusFilter from '../utils/invite-filter.js';
import { notify } from '../services/notification.js';
import { resolveCalendarTimezone } from '../services/recurrence.js';
import { assertInvitableOccurrence, formatOccurrenceStart } from '../services/occurrence-attendance.js';
import NotificationTypes from '../models/notificationTypes.js';

const conflict = code => new AppError(ERROR_MESSAGES[code], 409, ERROR_CODES[code]);

function isOwnerOrMember(calendar, userId) {
  return calendar.owner.equals(userId) || calendar.members.some(member => member.user.equals(userId));
}

function assertNotAlreadyInvolved(calendar, eventDoc, invitee, occurrenceStartAt) {
  if (!invitee) return;
  if (!eventDoc) {
    if (isOwnerOrMember(calendar, invitee._id)) throw conflict('ALREADY_MEMBER');
    return;
  }
  if (isOwnerOrMember(calendar, invitee._id)
    || eventDoc.author.equals(invitee._id)
    || eventDoc.attendees.some(attendee => attendee.equals(invitee._id))
    || (occurrenceStartAt && eventDoc.occurrence_attendees.some(entry => entry.user.equals(invitee._id)
      && entry.occurrence_start_at.getTime() === occurrenceStartAt.getTime()))) {
    throw conflict('ALREADY_ATTENDEE');
  }
}

export default class CalendarController {
  static async create(req, res) {
    const calendar = await DbCalendar.create({
      owner: req.user.id,
      ...req.body
    });
    res.status(201).json(calendar);
  }

  static async get(req, res) {
    res.json({ ...req.calendar.toJSON(), timezone: await resolveCalendarTimezone(req.calendar) });
  }

  static async getAll(req, res) {
    const { page, limit, skip } = req.pagination;
    const filter = {
      $or: [
        { owner: req.user.id },
        { 'members.user': req.user.id },
      ]
    };

    if (req.validatedQuery.is_archived !== undefined) {
      filter.is_archived = req.validatedQuery.is_archived;
    }
    if (req.validatedQuery.search !== undefined) {
      filter.title = { $regex: req.validatedQuery.search, $options: 'i' };
    }

    const [calendars, total] = await DbCalendar.findAndCount(filter, null, {
      sort: { created_at: 1 },
      skip,
      limit,
    });

    res.json({
      data: calendars,
      page,
      limit,
      total,
      total_pages: Math.ceil(total / limit),
    });
  }

  static async update(req, res) {
    assertCalendarMutable(req.calendar);
    Object.assign(req.calendar, req.body);
    await req.calendar.save();
    res.json(req.calendar);
  }

  static async delete(req, res) {
    if (!req.calendar.is_delitable()) {
      throw new ForbiddenError(ERROR_MESSAGES.INSUFFICIENT_PRIVILEGES);
    }
    await DbCalendar.findByIdAndDelete(req.params.id);
    await notify(NotificationTypes.CalendarDeleted, req.calendar, { calendar: req.calendar, actor: req.user.id });
    res.status(204).end();
  }

  static async getMembers(req, res) {
    const { page, limit, skip } = req.pagination;
    await req.calendar.populate([
      { path: 'owner', select: 'display_name' },
      { path: 'members.user', select: 'display_name' },
    ]);
    const allMembers = [
      { user: req.calendar.owner, is_owner: true },
      ...req.calendar.members,
    ];
    const total = allMembers.length;

    res.json({
      data: allMembers.slice(skip, skip + limit),
      page,
      limit,
      total,
      total_pages: Math.ceil(total / limit)
    });
  }

  static async getMember(req, res) {
    await req.calendar.populate([
      { path: 'owner', select: 'display_name' },
      { path: 'members.user', select: 'display_name' },
    ]);
    const member = req.calendar.members.find(m => m.user._id.equals(req.params.member_id));
    const isOwner = req.calendar.owner._id.equals(req.params.member_id);
    if (!member && !isOwner) {
      throw new NotFoundError(ERROR_MESSAGES.MISSING_MEMBER);
    }
    return res.json({ user: member, is_owner: isOwner },);
  }

  static async changeMemberPermissions(req, res) {
    assertCalendarMutable(req.calendar);
    if (req.params.member_id === req.user.id) {
      throw new ForbiddenError(ERROR_MESSAGES.INSUFFICIENT_PRIVILEGES);
    }
    const member = req.calendar.members.find(m => m.user.equals(req.params.member_id));
    if (!member) {
      throw new NotFoundError(ERROR_MESSAGES.MISSING_MEMBER);
    }
    const changes = {};
    for (const [permission, value] of Object.entries(req.body)) {
      if (member.permissions[permission] !== value) {
        changes[permission] = { from: member.permissions[permission], to: value };
      }
    }
    Object.assign(member.permissions, req.body);
    member.permissions.updated_at = new Date();
    await req.calendar.save();
    if (Object.keys(changes).length) {
      await notify(NotificationTypes.PermissionsChanged, req.calendar, {
        calendar: req.calendar, actor: req.user.id, users: [member.user], payload: { changes },
      });
    }
    res.json(member.permissions);
  }

  static async removeMember(req, res) {
    assertCalendarMutable(req.calendar);
    if (req.calendar.owner.equals(req.params.member_id)) {
      throw new ForbiddenError(ERROR_MESSAGES.INSUFFICIENT_PRIVILEGES);
    }

    const index = req.calendar.members.findIndex(m => m.user.equals(req.params.member_id));
    if (index === -1) {
      throw new NotFoundError(ERROR_MESSAGES.MISSING_MEMBER);
    }

    req.calendar.members.splice(index, 1);
    await req.calendar.save();
    await notify(NotificationTypes.MemberRemoved, req.calendar, {
      calendar: req.calendar, actor: req.user.id, users: [req.params.member_id],
    });
    res.status(204).end();
  }

  static async archive(req, res) {
    const wasArchived = req.calendar.is_archived;
    req.calendar.is_archived = true;
    await req.calendar.save();
    if (!wasArchived) {
      await notify(NotificationTypes.CalendarArchived, req.calendar, { calendar: req.calendar, actor: req.user.id });
    }
    res.json(req.calendar);
  }

  static async unarchive(req, res) {
    req.calendar.is_archived = false;
    await req.calendar.save();
    res.json(req.calendar);
  }

  static async getPreferences(req, res) {
    const preferences = await DbCalendarPreferences.findOne({ user: req.user.id, calendar: req.params.id });

    res.json(preferences ?? {
      user: req.user.id,
      calendar: req.params.id,
      color: null,
      is_hidden: false,
      is_muted: false,
      is_favorited: false,
    });
  }

  static async editPreferences(req, res) {
    if (req.calendar.is_default && req.body.is_hidden === true) {
      throw new ForbiddenError('The main calendar cannot be hidden.');
    }

    const preferences = await DbCalendarPreferences.findOneAndUpdate(
      { user: req.user.id, calendar: req.params.id },
      { $set: req.body },
      { new: true, upsert: true }
    );
    res.json(preferences);
  }

  static async invite(req, res) {
    assertCalendarMutable(req.calendar);
    if (req.calendar.is_default) throw new ForbiddenError('Cannot invite to your personal calendar.');
    const token = generateRandomToken();
    const token_hash = hashToken(token);

    if (req.body.type === InviteTypes.JoinLink) {
      const joinLink = await JoinLink.create({
        calendar: req.calendar._id,
        created_by: req.user.id,
        token_hash,
        expires_at: req.body.expires_at,
      });
      return res.status(201).json({ ...joinLink.getPublicFields(), token });
    }

    const { invited_email, invited_login, event, occurrence_start_at } = req.body;
    let eventDoc;
    let occurrence;

    if (event) {
      eventDoc = await DbEvent.findOne({ _id: event, calendar: req.calendar._id });
      if (!eventDoc) throw new BadRequestError("Event doesn't belong to the calendar.");
      if (occurrence_start_at) occurrence = await assertInvitableOccurrence(eventDoc, occurrence_start_at, req.calendar);
    }

    const invitee = await DbUser.findOne(invited_login ? { login: invited_login } : { email: matchEmail(invited_email) });
    if (invited_login && !invitee) throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);

    assertNotAlreadyInvolved(req.calendar, eventDoc, invitee, occurrence_start_at);

    const inviteeFilter = getInviteeFilter({ userId: invitee?._id, email: invitee?.email ?? invited_email });
    const sameTarget = { calendar: req.calendar._id, event: event ?? null, occurrence_start_at: occurrence_start_at ?? null, ...inviteeFilter };

    if (await DirectInvite.exists({ ...sameTarget, status: InviteStatuses.Accepting })) {
      throw new ConflictError(ERROR_MESSAGES.INVITE_BEING_ACCEPTED);
    }

    const livePending = await DirectInvite.exists({
      ...sameTarget,
      status: InviteStatuses.Pending,
      $and: [{ $or: [{ expires_at: null }, { expires_at: { $gt: new Date() } }] }],
    });
    if (livePending) throw conflict('INVITE_ALREADY_PENDING');

    const reviveFilter = invitee ? inviteeFilter : { invited_email: matchEmail(invited_email) };
    const filter = { calendar: req.calendar._id, event: event ?? null, occurrence_start_at: occurrence_start_at ?? null, status: InviteStatuses.Pending, ...reviveFilter };
    const inviteeFields = invitee ? { invited_user: invitee._id } : { invited_email: invited_email.toLowerCase() };

    let directInvite;
    try {
      directInvite = await DirectInvite.findOneAndUpdate(
        filter,
        {
          $set: { token_hash, created_by: req.user.id, expires_at: new Date(Date.now() + 7 * 86400000) },
          $setOnInsert: inviteeFields,
        },
        { new: true, upsert: true },
      );
    } catch (err) {
      if (err.code === 11000) throw conflict('INVITE_ALREADY_PENDING');
      throw err;
    }

    await notify(NotificationTypes.InviteReceived, directInvite, { calendar: req.calendar, actor: req.user.id });

    if (invited_email) {
      const inviter = await DbUser.findById(req.user.id);
      const occurrenceLabel = occurrence && formatOccurrenceStart(eventDoc, occurrence.start_at, inviter.timezone);
      sendMail(invited_email, token, eventDoc
        ? EMAIL_PRESETS.eventInvite(inviter.display_name, eventDoc.title, occurrenceLabel)
        : EMAIL_PRESETS.calendarInvite(inviter.display_name, req.calendar.title))
        .catch(err => logger.error({ err }, 'Failed to send invite email'));
    }

    res.status(201).json({ ...directInvite.getPublicFields(), token });
  }

  static async getInvites(req, res) {
    const { page, limit, skip } = req.pagination;
    const filter = {
      calendar: req.params.id,
      ...(req.validatedQuery.event && { event: new mongoose.Types.ObjectId(req.validatedQuery.event) }),
      ...getInviteStatusFilter(req.validatedQuery.status),
    };
    const [invites, total] = await DbInvite.findAndCount(filter, null, {
      sort: { created_at: -1, _id: -1 },
      limit,
      skip,
      populate: [
        { path: 'invited_user', select: 'display_name' },
        { path: 'event', select: 'title is_all_day' },
      ],
    });

    res.json({
      data: invites.map(i => i.getPublicFields()),
      page,
      limit,
      total,
      total_pages: Math.ceil(total / limit),
    });
  }

  static async deleteInvite(req, res) {
    const invite = await DbInvite.findOneAndDelete({ _id: req.params.invite_id, calendar: req.params.id, status: { $ne: InviteStatuses.Accepting } });
    if (!invite) {
      if (await DbInvite.exists({ _id: req.params.invite_id, calendar: req.params.id, status: InviteStatuses.Accepting })) {
        throw new ConflictError(ERROR_MESSAGES.INVITE_BEING_ACCEPTED);
      }
      throw new NotFoundError(ERROR_MESSAGES.MISSING_INVITE);
    }
    if (invite.status === InviteStatuses.Pending && (!invite.expires_at || invite.expires_at > new Date())) {
      await notify(NotificationTypes.InviteRevoked, invite, { calendar: req.calendar, actor: req.user.id });
    }
    res.status(204).end();
  }
}
