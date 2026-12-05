import { ForbiddenError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';

export function either(...middlewares) {
    return async function (req, res, next) {
        for (const middleware of middlewares) {
            let passed = false;
            try {
                await middleware(req, res, () => { passed = true; });
            } catch {
                continue;
            }
            if (passed) return next();
        }
        next(new ForbiddenError(ERROR_MESSAGES.INSUFFICIENT_PRIVILEGES));
    };
}
