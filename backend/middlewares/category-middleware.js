import DbCategory from '../models/category.js';
import { NotFoundError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';

export async function loadCategory(req, res, next) {
    const category = await DbCategory.findOne({ _id: req.params.category_id, calendar: req.calendar._id });
    if (!category) throw new NotFoundError(ERROR_MESSAGES.MISSING_CATEGORY);

    req.category = category;
    next();
}
