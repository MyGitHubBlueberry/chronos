import DbUser from '../models/user.js'
import DbRefreshToken from '../models/refreshToken.js';
import { ERROR_MESSAGES, ERROR_CODES } from '../utils/error-messages.js';
import { hash, matchHash, hashToken, generateRandomToken } from '../utils/hasher.js';
import { generateToken } from '../utils/jwt.js';
import { sendMail, EMAIL_PRESETS, isDevMode, buildMailLink } from '../services/mail.js';
import { ForbiddenError, ConflictError, UnauthorizedError, BadRequestError, NotFoundError } from '../utils/error.js';
import { ensureUserCalendars, loadUserHolidays, reloadUserHolidays } from '../services/user-calendars.js';
import logger from '../utils/logger.js';
import { notifyPendingInvites } from '../services/notification.js';
import { remapOwnedCalendarsTimezone } from '../services/occurrence-attendance.js';

const REFRESH_TOKEN_LIFETIME_MS = 24 * 60 * 60 * 1000;
const EMAIL_TOKEN_LIFETIME_MS = 10 * 60 * 60 * 1000;
const PASSWORD_REFRESH_TOKEN_LIFETIME_MS = 5 * 60 * 60 * 1000;

async function issueRefreshToken(userId) {
    const refresh = generateRandomToken();

    await DbRefreshToken.create({
        user: userId,
        token_hash: hashToken(refresh),
        expires_at: new Date(Date.now() + REFRESH_TOKEN_LIFETIME_MS),
    });

    return refresh;
}

async function findUserWithPassword(userId, password) {
    const user = await DbUser.findById(userId);
    if (!user) {
        throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);
    }
    if (!(await matchHash(password, user.password_hash))) {
        throw new BadRequestError(ERROR_MESSAGES.WRONG_PASSWORD, ERROR_CODES.WRONG_PASSWORD);
    }
    return user;
}

export default class AuthController {
    static async register(req, res) {
        const { login, email, password, display_name, country_code, timezone } = req.body;
        let user = await DbUser.findOne({ login });
        if (user) {
            throw new ConflictError(ERROR_MESSAGES.LOGIN_IN_USE);
        }
        user = await DbUser.findOne({ email });
        if (user) {
            throw new ConflictError(ERROR_MESSAGES.EMAIL_IN_USE);
        }

        const password_hash = await hash(password);
        const email_verification_token = generateRandomToken();

        user = new DbUser({
            login, email, display_name, password_hash,
            email_verification_token: hashToken(email_verification_token),
            email_verification_token_expires: new Date(Date.now() + EMAIL_TOKEN_LIFETIME_MS),
            country_code, timezone,
            is_region_confirmed: false,
        });

        await user.save();

        sendMail(email, email_verification_token, EMAIL_PRESETS.emailConfirm)
            .catch(err => logger.error({ err }, 'Failed to send mail'));

        return res.status(201).json({
            message: "User registered. " +
                "Please, check your email for verification.",
            ...(isDevMode && {
                dev: { token: email_verification_token, link: buildMailLink(email_verification_token, EMAIL_PRESETS.emailConfirm).href }
            }),
        });
    }

    static async login(req, res) {
        const { login, password } = req.body;

        const user = await DbUser.findOne({ login });

        if (!user || !(await matchHash(password, user.password_hash))) {
            throw new UnauthorizedError(ERROR_MESSAGES.INVALID_CREDENTIALS);
        }

        if (!user.is_email_confirmed) {
            throw new ForbiddenError(ERROR_MESSAGES.EMAIL_NOT_CONFIRMED);
        }

        const holidayCalendar = await ensureUserCalendars(user);
        loadUserHolidays(user, holidayCalendar)
            .catch(err => logger.error({ err, userId: user.id }, 'Failed to load user holidays'));

        await notifyPendingInvites(user);

        const refresh = await issueRefreshToken(user._id);

        res.json({
            refresh,
            jwt: generateToken({ id: user.id }),
            user: user.getPublicFields(),
        });
    }

    static async logout(req, res) {
        await DbRefreshToken.updateOne({ token_hash: hashToken(req.body.token) }, { $set: { revoked: true } });

        res.status(204).end();
    }

    static async refreshJwt(req, res) {
        const { token } = req.body;
        const oldHash = hashToken(token);
        const refresh = generateRandomToken();
        const now = new Date();

        const tokenTable = await DbRefreshToken.findOneAndUpdate(
            { token_hash: oldHash, revoked: { $ne: true }, expires_at: { $gt: now } },
            {
                $set: {
                    token_hash: hashToken(refresh),
                    expires_at: new Date(now.getTime() + REFRESH_TOKEN_LIFETIME_MS),
                },
            },
            { returnDocument: 'after' }
        ).populate('user');

        if (!tokenTable) {
            const stale = await DbRefreshToken.findOne({ token_hash: oldHash });
            if (stale?.revoked) {
                throw new ForbiddenError(ERROR_MESSAGES.REFRESH_TOKEN_REVOKED);
            }
            if (stale) {
                throw new ForbiddenError(ERROR_MESSAGES.REFRESH_TOKEN_EXPIRED);
            }
            throw new ForbiddenError(ERROR_MESSAGES.REFRESH_TOKEN_INVALID);
        }

        const user = tokenTable.user;
        if (!user) {
            throw new ForbiddenError(ERROR_MESSAGES.REFRESH_TOKEN_INVALID);
        }

        res.json({
            refresh,
            jwt: generateToken({ id: user.id })
        });
    }

    static async requestPasswordResetEmail(req, res) {
        const token = generateRandomToken();
        const user = await DbUser.findOneAndUpdate(
            { email: req.body.email },
            {
                $set: {
                    password_reset_token: hashToken(token),
                    password_reset_token_expires: new Date(Date.now() + PASSWORD_REFRESH_TOKEN_LIFETIME_MS),
                }
            },
        );
        if (user) {
            sendMail(user.email, token, EMAIL_PRESETS.passwordReset)
                .catch(err => logger.error({ err }, 'Failed to send mail'));
        }
        return res.status(202).json({
            message: 'If eligible, the account will receive a password reset email.',
            ...(isDevMode && user && {
                dev: { token, link: buildMailLink(token, EMAIL_PRESETS.passwordReset).href }
            }),
        });
    }

    static async requestEmailVerification(req, res) {
        const token = generateRandomToken();
        const user = await DbUser.findOneAndUpdate(
            { email: req.body.email, is_email_confirmed: false },
            {
                $set: {
                    email_verification_token: hashToken(token),
                    email_verification_token_expires: new Date(Date.now() + EMAIL_TOKEN_LIFETIME_MS),
                }
            },
        );
        if (user) {
            sendMail(user.email, token, EMAIL_PRESETS.emailConfirm)
                .catch(err => logger.error({ err }, 'Failed to send mail'));
        }
        return res.status(202).json({
            message: 'If eligible, the account will receive a verification email.',
            ...(isDevMode && user && {
                dev: { token, link: buildMailLink(token, EMAIL_PRESETS.emailConfirm).href }
            }),
        });
    }

    static async confirmEmail(req, res) {
        const { confirm_token } = req.params;

        if (!confirm_token) {
            throw new BadRequestError(ERROR_MESSAGES.EMAIL_TOKEN_MISSING);
        }

        const filter = {
            email_verification_token: hashToken(confirm_token),
            email_verification_token_expires: { $gt: new Date() },
            is_email_confirmed: false,
        };
        const user = await DbUser.findOne(filter);

        if (!user) {
            throw new BadRequestError(ERROR_MESSAGES.EMAIL_TOKEN_ERROR);
        }

        const holidayCalendar = await ensureUserCalendars(user);
        const confirmed = await DbUser.findOneAndUpdate({
            ...filter,
            _id: user._id,
            email_verification_token_expires: { $gt: new Date() },
        }, {
            $set: {
                is_email_confirmed: true,
                email_verification_token: null,
                email_verification_token_expires: null,
            },
        }, { new: true });

        if (!confirmed && !await DbUser.exists({ _id: user._id, is_email_confirmed: true })) {
            throw new BadRequestError(ERROR_MESSAGES.EMAIL_TOKEN_ERROR);
        }
        if (confirmed) {
            loadUserHolidays(confirmed, holidayCalendar)
                .catch(err => logger.error({ err, userId: user.id }, 'Failed to load user holidays'));
        }

        return res.json({ message: "Account verified successfully." });
    }

    static async confirmPasswordReset(req, res) {
        const { confirm_token } = req.params;
        const { new_password } = req.body;

        const user = await DbUser.findOne({
            password_reset_token: hashToken(confirm_token),
            password_reset_token_expires: { $gt: Date.now() },
        });

        if (!user) {
            throw new BadRequestError(ERROR_MESSAGES.RESET_TOKEN_ERROR);
        }

        user.password_hash = await hash(new_password);
        user.password_reset_token = null;
        user.password_reset_token_expires = null;

        await user.save();
        await DbRefreshToken.deleteMany({ user: user._id });

        res.json({ message: "Password updated successfully." })
    }

    static async updateProfile(req, res) {
        const { login, display_name, timezone, country_code } = req.body;

        const previous = await DbUser.findById(req.user.id);
        if (!previous) {
            throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);
        }

        const update = { updated_at: new Date() };
        if (display_name !== undefined) update.display_name = display_name;
        if (login !== undefined) update.login = login;
        if (timezone !== undefined) update.timezone = timezone;
        if (country_code !== undefined) update.country_code = country_code;
        if (timezone !== undefined || country_code !== undefined) update.is_region_confirmed = true;

        let user;
        try {
            user = await DbUser.findByIdAndUpdate(req.user.id, { $set: update }, { new: true });
        } catch (err) {
            if (err.code === 11000) throw new ConflictError(ERROR_MESSAGES.LOGIN_IN_USE);
            throw err;
        }
        if (!user) {
            throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);
        }

        if (country_code !== undefined && country_code !== previous.country_code) {
            await reloadUserHolidays(user)
                .catch(err => logger.error({ err, userId: user.id }, 'Failed to reload user holidays'));
        }

        if (timezone !== undefined && (user.timezone || 'UTC') !== (previous.timezone || 'UTC')) {
            await remapOwnedCalendarsTimezone(user._id, previous.timezone || 'UTC')
                .catch(err => logger.error({ err, userId: user.id }, 'Failed to remap occurrence attendance after timezone change'));
        }

        res.json(user.getPublicFields());
    }

    static async verifyPassword(req, res) {
        await findUserWithPassword(req.user.id, req.body.password);

        res.status(204).end();
    }

    static async changePassword(req, res) {
        const { current_password, new_password } = req.body;

        const user = await findUserWithPassword(req.user.id, current_password);

        user.password_hash = await hash(new_password);
        await user.save();

        await DbRefreshToken.deleteMany({ user: user._id });
        const refresh = await issueRefreshToken(user._id);

        res.json({
            message: "Password updated successfully.",
            refresh,
            jwt: generateToken({ id: user.id }),
            user: user.getPublicFields(),
        });
    }

    static async deleteAccount(req, res) {
        const user = await findUserWithPassword(req.user.id, req.body.password);

        await DbRefreshToken.deleteMany({ user: user._id });
        await DbUser.findOneAndDelete({ _id: user._id });

        res.status(204).end();
    }
}
