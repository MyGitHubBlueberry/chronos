import DbInvite from '../models/invite.js';
import DbEvent from '../models/event.js';
import { DbCalendar } from '../models/calendar.js';
import InviteStatuses from '../models/inviteStatuses.js';
import { BadRequestError, NotFoundError, ForbiddenError } from '../utils/error.js';
import { hashToken } from '../utils/hasher.js';

async function getLiveInvite(token) {
  const token_hash = hashToken(token);
  const invite = await DbInvite.findOne({ token_hash });
  if (!invite) throw new NotFoundError("Invite doesn't exist.");

  if (invite.status && invite.status !== InviteStatuses.Pending) {
    throw new BadRequestError(`Invite is ${invite.status}.`);
  }

  if (invite.expires_at && invite.expires_at < new Date()) {
    if (invite.status) {
      invite.status = InviteStatuses.Expired;
      await invite.save();
    }
    throw new BadRequestError('Invite has expired.');
  }

  return invite;
}

export default class InviteController {
  static async view(req, res) {
    const invite = await getLiveInvite(req.params.token);

    const populatePaths = [
      { path: 'calendar', select: 'title' },
      { path: 'created_by', select: 'display_name' },
    ];
    if (invite.event) populatePaths.push({ path: 'event', select: 'title' });
    await invite.populate(populatePaths);

    res.json(invite.getPublicFields());
  }

  static async accept(req, res) {
    const invite = await getLiveInvite(req.params.token);

    if (invite.invited_user && !invite.invited_user.equals(req.user.id)) {
      throw new ForbiddenError("This invite isn't addressed to you.");
    }

    if (invite.event) {
      const event = await DbEvent.findById(invite.event);
      if (!event.attendees.some(a => a.equals(req.user.id))) {
        event.attendees.push(req.user.id);
        await event.save();
      }
    } else {
      const calendar = await DbCalendar.findById(invite.calendar);
      if (!calendar.members.some(m => m.user.equals(req.user.id))) {
        calendar.members.push({
          user: req.user.id,
          joined_at: Date.now()
        });
        await calendar.save();
      }
    }

    if (invite.status) {
      invite.status = InviteStatuses.Accepted;
      invite.invited_user = req.user.id;
      await invite.save();
    }

    res.json(invite.getPublicFields());
  }

  static async decline(req, res) {
    const invite = await getLiveInvite(req.params.token);

    if (!invite.status) {
      throw new BadRequestError("Join links can't be declined.");
    }

    if (invite.invited_user && !invite.invited_user.equals(req.user.id)) {
      throw new ForbiddenError("This invite isn't addressed to you.");
    }

    invite.status = InviteStatuses.Declined;
    await invite.save();

    res.status(204).end();
  }
}
