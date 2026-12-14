import DbUser from '../models/user.js'
import DbRefreshToken from '../models/refreshToken.js';
import { DbCalendar } from '../models/calendar.js'
import { ERROR_MESSAGES } from '../utils/error-messages.js';
import { hash, matchHash, hashToken, generateRandomToken } from '../utils/hasher.js';
import { generateToken } from '../utils/jwt.js';
import { sendMail, EMAIL_PRESETS } from '../services/mail.js';
import { ForbiddenError, ConflictError, UnauthorizedError, BadRequestError } from '../utils/error.js';
import { getHolidays } from '../services/holiday.js';
import { Arrangement } from '../models/event.js';
import logger from '../utils/logger.js';
import { notifyPendingInvites } from '../services/notification.js';

const REFRESH_TOKEN_LIFETIME_MS = 24 * 60 * 60 * 1000;
const EMAIL_TOKEN_LIFETIME_MS = 10 * 60 * 60 * 1000;
const PASSWORD_REFRESH_TOKEN_LIFETIME_MS = 5 * 60 * 60 * 1000;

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
            country_code, timezone
        });

        await user.save();

        sendMail(email, email_verification_token, EMAIL_PRESETS.emailConfirm)
            .catch(err => logger.error({ err }, 'Failed to send mail'));

        return res.status(201).json({
            message: "User registered. " +
                "Please, check your email for verification."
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

        await notifyPendingInvites(user);

        const refresh = generateRandomToken();

        await DbRefreshToken.findOneAndUpdate(
            { user: user._id },
            {
                token_hash: hashToken(refresh),
                expires_at: new Date(Date.now() + REFRESH_TOKEN_LIFETIME_MS),
                revoked: false,
            },
            { upsert: true }
        );

        res.json({
            refresh,
            jwt: generateToken({ id: user.id }),
            user: user.getPublicFields(),
        });
    }

    static async logout(req, res) {
        await DbRefreshToken.findOneAndUpdate(
            {
                user: req.user.id
            },
            {
                $set: {
                    revoked: true,
                }
            });

        res.status(204).end();
    }

    static async refreshJwt(req, res) {
        const { token } = req.body;
        const tokenTable = await DbRefreshToken.findOne({ token_hash: hashToken(token) }).populate('user');

        if (!tokenTable) {
            throw new ForbiddenError(ERROR_MESSAGES.REFRESH_TOKEN_INVALID);
        }

        if (tokenTable.revoked) {
            throw new ForbiddenError(ERROR_MESSAGES.REFRESH_TOKEN_REVOKED);
        }

        if (tokenTable.expires_at < Date.now()) {
            throw new ForbiddenError(ERROR_MESSAGES.REFRESH_TOKEN_EXPIRED);
        }

        const user = tokenTable.user;
        const refresh = generateRandomToken();

        tokenTable.token_hash = hashToken(refresh);
        tokenTable.expires_at = new Date(Date.now() + REFRESH_TOKEN_LIFETIME_MS);

        await tokenTable.save();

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
        return res.status(202).json({ message: 'If eligible, the account will receive a password reset email.' });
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
        return res.status(202).json({ message: 'If eligible, the account will receive a verification email.' });
    }

    static async confirmEmail(req, res) {
        const { confirm_token } = req.params;

        if (!confirm_token) {
            throw new BadRequestError(ERROR_MESSAGES.EMAIL_TOKEN_MISSING);
        }

        const user = await DbUser.findOneAndUpdate(
            {
                email_verification_token: hashToken(confirm_token),
                email_verification_token_expires: { $gt: new Date() },
                is_email_confirmed: false,
            },
            {
                $set: {
                    is_email_confirmed: true,
                    email_verification_token: null,
                    email_verification_token_expires: null,
                }
            },
        );

        if (!user) {
            throw new BadRequestError(ERROR_MESSAGES.EMAIL_TOKEN_ERROR);
        }

        const [defaultCalendar, holidayCalendar]
            = await DbCalendar.create([
                {
                    title: "Calendar",
                    description: "Your default calendar.",
                    owner: user._id,
                    is_default: true,
                },
                {
                    title: "Holiday Calendar",
                    description: "This calendar contains holidays",
                    owner: user._id,
                    is_holiday: true,
                },
            ]);

        const holidays = await getHolidays({
            country_code: user.country_code,
            year: new Date().getFullYear()
        });

        //todo: maybe add category
        if (holidays) {
            await Arrangement.insertMany(holidays.map((holiday) => {
                return {
                    title: holiday.name,
                    calendar: holidayCalendar._id,
                    author: user._id,
                    start_at: new Date(holiday.date),
                    is_all_day: true,
                }
            }));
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

        res.json({ message: "Password updated successfully." })
    }
}
