import { z } from 'zod';

function paginationSchema({ defaultLimit = 20, maxLimit = 100 } = {}) {
    return z.object({
        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(maxLimit).default(defaultLimit),
    });
}

export { paginationSchema };
