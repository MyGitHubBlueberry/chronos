import DbCategory from '../models/category.js';
import { ConflictError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';
import { assertCalendarMutable } from '../middlewares/calendar-middleware.js';

export default class CategoryController {
  static async create(req, res) {
    assertCalendarMutable(req.calendar);
    const { title, color } = req.body;

    try {
      const category = await DbCategory.create({ calendar: req.calendar._id, title, color });
      res.status(201).json(category);
    } catch (err) {
      if (err.code === 11000) throw new ConflictError(ERROR_MESSAGES.CATEGORY_TITLE_IN_USE);
      throw err;
    }
  }

  static async getAll(req, res) {
    const { page, limit, skip } = req.pagination;
    const [categories, total] = await DbCategory.findAndCount({ calendar: req.calendar._id }, null, {
      sort: { title: 1 },
      skip,
      limit,
    });

    res.json({
      data: categories,
      page,
      limit,
      total,
      total_pages: Math.ceil(total / limit),
    });
  }

  static async getById(req, res) {
    res.json(req.category);
  }

  static async update(req, res) {
    assertCalendarMutable(req.calendar);
    try {
      const category = await DbCategory.findOneAndUpdate(
        { _id: req.category._id },
        { $set: req.body },
        { new: true },
      );
      res.json(category);
    } catch (err) {
      if (err.code === 11000) throw new ConflictError(ERROR_MESSAGES.CATEGORY_TITLE_IN_USE);
      throw err;
    }
  }

  static async delete(req, res) {
    assertCalendarMutable(req.calendar);
    await DbCategory.findOneAndDelete({ _id: req.category._id });
    res.status(204).end();
  }
}
