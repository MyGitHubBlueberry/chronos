import { ValidationError } from "../utils/error.js";
import { ERROR_MESSAGES } from "../utils/error-messages.js";

export default function validate(schema, source = 'body') {
    return function(req, res, next) {
        const selectedSchema = typeof schema === 'function' ? schema(req) : schema;
        const result = selectedSchema.safeParse(req[source]);

        if (!result.success) {
            throw new ValidationError(ERROR_MESSAGES.VALIDATION_FAILED, result.error.flatten());
        }

        if (source === 'query') {
            req.validatedQuery = result.data;
        } else {
            req[source] = result.data;
        }
        next();
    }
}
