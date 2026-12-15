import express from 'express';

import auth from '../controllers/auth-controller.js';
import validate from   '../middlewares/validate-middleware.js';
import authenticateToken from '../middlewares/auth-middleware.js';
import {
    jwtRefreshSchema, logoutSchema, loginSchema, emailSchema, passwordResetSchema, registerSchema,
    updateProfileSchema, changePasswordSchema, deleteAccountSchema, verifyPasswordSchema,
} from '../validators/auth-validator.js';

const router = express.Router();

router.post("/register",
    validate(registerSchema),
    auth.register);
router.post("/login",
    validate(loginSchema),
    auth.login);
router.post("/logout",
    validate(logoutSchema),
    auth.logout);
router.post("/refresh-jwt",
    validate(jwtRefreshSchema),
    auth.refreshJwt);

router.post("/resend-email-verification",
    validate(emailSchema),
    auth.requestEmailVerification);
router.post("/resend-password-reset-verification",
    validate(emailSchema),
    auth.requestPasswordResetEmail);

router.post("/confirm-email/:confirm_token",
    auth.confirmEmail);
router.post("/reset-password/:confirm_token",
    validate(passwordResetSchema),
    auth.confirmPasswordReset);

router.patch("/me",
    authenticateToken,
    validate(updateProfileSchema),
    auth.updateProfile);
router.post("/verify-password",
    authenticateToken,
    validate(verifyPasswordSchema),
    auth.verifyPassword);
router.post("/change-password",
    authenticateToken,
    validate(changePasswordSchema),
    auth.changePassword);
router.delete("/me",
    authenticateToken,
    validate(deleteAccountSchema),
    auth.deleteAccount);

export default router;
