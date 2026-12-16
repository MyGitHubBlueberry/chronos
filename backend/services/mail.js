import nodemailer from 'nodemailer';
import { AppError } from '../utils/error.js';
import logger from '../utils/logger.js';

const ignoreNotice = "If you did not request this, you can ignore this email.";

export const isDevMode = process.env.NODE_ENV !== 'production';

export const EMAIL_PRESETS = Object.freeze({
    emailConfirm: {
        subject: 'Confirm your Chronos email',
        aboutTheLink: "Click this link to confirm your email and activate your account: ",
        url: '/confirm-email',
    },
    passwordReset: {
        subject: 'Reset your Chronos password',
        aboutTheLink: "Click this link to confirm reset password for your Chronos account: ",
        url: '/reset-password',
    },
    calendarInvite: (whoInvited, calendarName) => {
        return {
            subject: 'You are invited to Chronos calendar',
            aboutTheLink: `You got invited to Chronos calendar '${calendarName}' by '${whoInvited}'.\n Click this link to join the calendar (registration is required): `,
            url: '/invite',
        }
    },
    eventInvite: (whoInvited, eventName, occurrenceLabel) => {
        return {
            subject: 'You are invited to Chronos event',
            aboutTheLink: `You got invited to Chronos event '${eventName}'${occurrenceLabel ? ` (${occurrenceLabel})` : ''} by '${whoInvited}'.\n Click this link to join the event (registration is required): `,
            url: '/invite',
        }
    },
});

export function buildMailLink(token, emailPreset) {
    const baseUrl = process.env.FRONTEND_PUBLIC_URL?.trim() || 'http://localhost:5173';
    const link = new URL(emailPreset.url, baseUrl);
    link.hash = new URLSearchParams({ token }).toString();
    return link;
}

export async function sendMail(to, token, emailPreset) {
    const link = buildMailLink(token, emailPreset);

    if (isDevMode) {
        logger.info({ to, token, link: link.href }, 'Dev: email link (bypass real inbox)');
    }

    const { ETHEREAL_USER, ETHEREAL_PASS } = process.env;
    if (!ETHEREAL_USER || !ETHEREAL_PASS) {
        throw new AppError('Email delivery is unavailable.', 503);
    }

    const htmlLink = link.href.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
    const transport = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        requireTLS: true,
        auth: { user: ETHEREAL_USER, pass: ETHEREAL_PASS },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 8000,
    });

    try {
        await transport.sendMail({
            from: { name: 'Chronos', address: ETHEREAL_USER },
            to,
            subject: emailPreset.subject,
            text: `${emailPreset.subject}: ${emailPreset.aboutTheLink}${link.href}\n\n${ignoreNotice}`,
            html: `
                <h3>${emailPreset.subject}</h3>
                <p>${emailPreset.aboutTheLink}<a href="${htmlLink}">${emailPreset.subject}</a></p>
                <p>${ignoreNotice}</p>`,
        });
    } catch {
        throw new AppError('Email delivery is temporarily unavailable.', 503);
    }
}
