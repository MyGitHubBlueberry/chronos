const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const matchEmail = email => new RegExp(`^${escapeRegex(email)}$`, 'i');

export function getInviteeFilter({ userId, email }) {
    const conditions = [];
    if (userId) conditions.push({ invited_user: userId });
    if (email) conditions.push({ invited_user: null, invited_email: matchEmail(email) });
    return { $or: conditions };
}
