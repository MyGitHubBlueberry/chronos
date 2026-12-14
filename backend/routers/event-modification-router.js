import express from 'express';
import modification from '../controllers/event-modification-controller.js';
import validate from '../middlewares/validate-middleware.js';
import paginate from '../middlewares/pagination-middleware.js';
import { authorizeCalendar } from '../middlewares/calendar-middleware.js';
import { authorizeEvent, authorizeEventRead } from '../middlewares/event-middleware.js';
import { loadModification } from '../middlewares/event-modification-middleware.js';
import { eventParamsSchema } from '../validators/event-validator.js';
import { modificationCreateSchema, modificationUpdateSchema, modificationParamsSchema } from '../validators/event-modification-validator.js';

const router = express.Router({ mergeParams: true });

router.use(validate(eventParamsSchema, 'params'));

router.post('/',
  authorizeCalendar(),
  authorizeEvent('update'),
  validate(modificationCreateSchema),
  modification.create);
router.get('/',
  authorizeEventRead,
  paginate(),
  modification.getAll);
router.get('/:modification_id',
  validate(modificationParamsSchema, 'params'),
  authorizeEventRead,
  loadModification,
  modification.get);
router.patch('/:modification_id',
  validate(modificationParamsSchema, 'params'),
  authorizeCalendar(),
  authorizeEvent('update'),
  loadModification,
  validate(modificationUpdateSchema),
  modification.update);
router.delete('/:modification_id',
  validate(modificationParamsSchema, 'params'),
  authorizeCalendar(),
  authorizeEvent('update'),
  loadModification,
  modification.delete);

export default router;
