import { ValidationError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';
import { paginationSchema } from '../validators/pagination-validator.js';

export default function paginate({ defaultLimit, maxLimit } = {}) {
    const schema = paginationSchema({ defaultLimit, maxLimit });

    return function(req, res, next) {
        const result = schema.safeParse(req.query);

        if (!result.success) {
            throw new ValidationError(ERROR_MESSAGES.VALIDATION_FAILED, result.error.flatten());
        }

        const { page, limit } = result.data;
        req.pagination = { page, limit, skip: (page - 1) * limit };
        next();
    };
}
