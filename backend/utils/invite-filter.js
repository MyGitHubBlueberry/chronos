import InviteStatuses from '../models/inviteStatuses.js';

export default function getInviteStatusFilter(status) {
    const now = new Date();

    if (status === InviteStatuses.Pending) {
        return {
            status,
            $or: [{ expires_at: null }, { expires_at: { $gt: now } }],
        };
    }

    if (status === InviteStatuses.Expired) {
        return {
            $or: [
                { status },
                { status: InviteStatuses.Pending, expires_at: { $lte: now } },
            ],
        };
    }

    return status ? { status } : {};
}
