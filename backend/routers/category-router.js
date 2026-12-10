import express from 'express';

import categories from '../controllers/category-controller.js';
import validate from '../middlewares/validate-middleware.js';
import paginate from '../middlewares/pagination-middleware.js';
import { createCategorySchema, patchCategorySchema } from '../validators/category-validator.js';
import { authorizeCalendar } from '../middlewares/calendar-middleware.js';
import { loadCategory } from '../middlewares/category-middleware.js';
import CalendarPermissions from '../models/calendarPermissions.js';

const router = express.Router({ mergeParams: true });

router.post('/',
  authorizeCalendar(CalendarPermissions.CanManageCategories),
  validate(createCategorySchema),
  categories.create);

router.get('/',
  authorizeCalendar(),
  paginate(),
  categories.getAll);

router.get('/:category_id',
  authorizeCalendar(),
  loadCategory,
  categories.getById);

router.patch('/:category_id',
  authorizeCalendar(CalendarPermissions.CanManageCategories),
  loadCategory,
  validate(patchCategorySchema),
  categories.update);

router.delete('/:category_id',
  authorizeCalendar(CalendarPermissions.CanManageCategories),
  loadCategory,
  categories.delete);

export default router;
