const ERROR_MESSAGES = Object.freeze({
    TOKEN_REQUIRED: 'Access token required.',
    TOKEN_INVALID: 'Access token is invalid.',
    TOKEN_EXPIRED: 'Access token expired.',
    EMAIL_TOKEN_MISSING: 'Email verification token is missing.',
    EMAIL_TOKEN_ERROR: 'Email verification token has expired or invalid. Request a new verification email.',
    REFRESH_TOKEN_REVOKED: 'Refresh token is revoked. Please log in again.',
    REFRESH_TOKEN_INVALID: 'Refresh token is invalid.',
    REFRESH_TOKEN_EXPIRED: 'Refresh token has expired. Please log in again.',
    RESET_TOKEN_ERROR: 'Reset token has expired or invalid. Request password reset again.',
    RESET_TOKEN_MISSING: 'Reset token is missing.',
    INSUFFICIENT_PRIVILEGES: 'Insufficient privileges.',
    INVALID_CREDENTIALS: 'Invalid login credentials.',
    WRONG_PASSWORD: 'Incorrect password.',
    USER_NOT_FOUND: 'User not found.',
    EMAIL_IN_USE: 'Email is already in use.',
    LOGIN_IN_USE: 'Login is already in use.',
    MISSING_CALENDAR: 'Calendar not found.',
    MISSING_EVENT: 'Event not found.',
    MISSING_MODIFICATION: 'Event modification not found.',
    MODIFICATION_EXISTS: 'This occurrence already has a modification.',
    MISSING_MEMBER: 'Member not found.',
    MISSING_INVITE: 'Invite not found.',
    MISSING_CATEGORY: 'Category not found.',
    CATEGORY_TITLE_IN_USE: 'A category with this title already exists in this calendar.',
    VALIDATION_FAILED: 'Validation Failed',
    EMAIL_NOT_CONFIRMED: 'Please, verify your email.',
    INVITE_EXPIRED: 'Invite has expired.',
    INVITE_NOT_PENDING: 'Invitation is no longer pending.',
    INVITE_BEING_ACCEPTED: 'Invitation is being accepted.',
    NOT_INVITE_RECIPIENT: 'This invite was not sent to you.',
});

const ERROR_CODES = Object.freeze({
    WRONG_PASSWORD: 'WRONG_PASSWORD',
});

export { ERROR_MESSAGES, ERROR_CODES };
