import { z } from "zod";

const TIMEZONE_FORMAT = /^[A-Za-z][A-Za-z0-9_+\-/]*$/;
const COUNTRY_CODE_FORMAT = /^[A-Z]{2}$/;

function isValidTimeZone(value) {
    if (!TIMEZONE_FORMAT.test(value)) return false;
    try {
        new Intl.DateTimeFormat('en', { timeZone: value });
        return true;
    } catch {
        return false;
    }
}

const loginField = z.string().trim()
    .min(3, "Login must be at least 3 characters long.")
    .max(32, "Login must be at most 32 characters long.")
    .refine(value => !value.includes('@'), { message: "Login must not contain '@'." });

const timezoneField = z.string().trim()
    .min(1, "Timezone must not be empty.")
    .refine(isValidTimeZone, { message: "Timezone must be a valid IANA time zone." });

const countryCodeField = z.string().trim()
    .min(1, "Country code must not be empty.")
    .regex(COUNTRY_CODE_FORMAT, { message: "Country code must be an uppercase ISO 3166-1 alpha-2 code." });

const blankToUndefined = value => (typeof value === 'string' && value.trim() === '' ? undefined : value);

const registerSchema = z.object({
    display_name: z.string().nonempty(),
    login: loginField,
    email: z.string().email(),
    password: z.string().min(8),
    timezone: z.preprocess(blankToUndefined, timezoneField.optional()),
    country_code: z.preprocess(
        value => {
            const normalized = blankToUndefined(value);
            return typeof normalized === 'string' ? normalized.trim().toUpperCase() : normalized;
        },
        countryCodeField.optional(),
    ),
});

const loginSchema = z.object({
    login: z.string().min(3).max(32),
    password: z.string().min(8),
});

const jwtRefreshSchema = z.object({
    token: z.string().length(64)
});

const logoutSchema = z.object({
    token: z.string().length(64)
});

const emailSchema = z.object({
    email: z.email()
});

const passwordResetSchema = z.object({
    new_password: z.string().min(8),
});

const updateProfileSchema = z.object({
    display_name: z.string().trim().min(1, "Display name must not be empty.").optional(),
    login: loginField.optional(),
    timezone: timezoneField.optional(),
    country_code: countryCodeField.optional(),
}).refine(data => Object.keys(data).length > 0, {
    message: "At least one field must be provided.",
});

const changePasswordSchema = z.object({
    current_password: z.string().min(8),
    new_password: z.string().min(8),
});

const deleteAccountSchema = z.object({
    password: z.string().min(8),
});

const verifyPasswordSchema = z.object({
    password: z.string().min(8),
});

export {
    registerSchema, loginSchema, jwtRefreshSchema, logoutSchema, emailSchema, passwordResetSchema,
    updateProfileSchema, changePasswordSchema, deleteAccountSchema, verifyPasswordSchema,
};
