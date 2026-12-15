import { z } from "zod";

const registerSchema = z.object({
    display_name: z.string().nonempty(),
    login: z.string().min(3).max(32),
    email: z.string().email(),
    password: z.string().min(8),
    timezone: z.string(),
    country_code: z.string(),
});

const loginSchema = z.object({
    login: z.string().min(3).max(32),
    password: z.string().min(8),
});

const jwtRefreshSchema = z.object({
    token: z.string().length(64)
});

const emailSchema = z.object({
    email: z.email()
});

const passwordResetSchema = z.object({
    new_password: z.string().min(8),
});

const updateProfileSchema = z.object({
    display_name: z.string().nonempty().optional(),
    login: z.string().min(3).max(32).optional(),
    timezone: z.string().optional(),
    country_code: z.string().optional(),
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
    registerSchema, loginSchema, jwtRefreshSchema, emailSchema, passwordResetSchema,
    updateProfileSchema, changePasswordSchema, deleteAccountSchema, verifyPasswordSchema,
};
