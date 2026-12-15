import DbUser from '../models/user.js';
import { DirectInvite } from '../models/invite.js';
import { hashToken } from '../utils/hasher.js';
import { ForbiddenError, NotFoundError, UnauthorizedError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';

export async function loadInviteRecipient(req, res, next) {
    const user = await DbUser.findById(req.user.id);
    if (!user) throw new UnauthorizedError(ERROR_MESSAGES.USER_NOT_FOUND);
    if (!user.is_email_confirmed) throw new ForbiddenError(ERROR_MESSAGES.EMAIL_NOT_CONFIRMED);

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
    if (req.params.invite_id) {
        const invite = await DirectInvite.findOne({ _id: req.params.invite_id, ...req.inviteRecipientFilter });
        if (!invite) throw new NotFoundError(ERROR_MESSAGES.MISSING_INVITE);
        req.invite = invite;
        return next();
    }

    const invite = await DirectInvite.findOne({ token_hash: hashToken(req.body.token) });
    if (!invite) throw new NotFoundError(ERROR_MESSAGES.MISSING_INVITE);

    const isRecipient = await DirectInvite.exists({ _id: invite._id, ...req.inviteRecipientFilter });
    if (!isRecipient) throw new ForbiddenError(ERROR_MESSAGES.NOT_INVITE_RECIPIENT);

    req.invite = invite;
    next();
}
