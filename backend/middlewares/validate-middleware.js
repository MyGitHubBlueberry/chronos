import { ValidationError } from "../utils/error.js";

export default function validate(schema, source = 'body') {
    return function(req, res, next) {
        const selectedSchema = typeof schema === 'function' ? schema(req) : schema;
        const result = selectedSchema.safeParse(req[source]);

        if (!result.success) {
            throw new ValidationError('Validation Failed', result.error.flatten());
        }

        if (source === 'query') {
            req.validatedQuery = result.data;
        } else {
            req[source] = result.data;
        }
        next();
    }
}
