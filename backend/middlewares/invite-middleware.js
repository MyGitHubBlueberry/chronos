import DbUser from '../models/user.js';
import { DirectInvite } from '../models/invite.js';
import { hashToken } from '../utils/hasher.js';
import { ForbiddenError, NotFoundError, UnauthorizedError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';

export async function loadInviteRecipient(req, res, next) {
    const user = await DbUser.findById(req.user.id);
    if (!user) throw new UnauthorizedError(ERROR_MESSAGES.USER_NOT_FOUND);
    if (!user.is_email_confirmed) throw new ForbiddenError('Please, verify your email.');

    req.inviteRecipient = user;
    const email = new RegExp(`^${user.email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
    req.inviteRecipientFilter = {
        $or: [
            { invited_user: user._id },
            { invited_user: null, invited_email: email },
        ],
    };
    next();
}

export async function loadInvite(req, res, next) {
    const filter = req.params.invite_id
        ? { _id: req.params.invite_id }
        : { token_hash: hashToken(req.body.token) };
    const invite = await DirectInvite.findOne({ ...filter, ...req.inviteRecipientFilter });
    if (!invite) throw new NotFoundError(ERROR_MESSAGES.MISSING_INVITE);

    req.invite = invite;
    next();
}
