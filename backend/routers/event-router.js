import express from 'express';
import event from '../controllers/event-controller.js';
import validate from '../middlewares/validate-middleware.js';
import { authorizeCalendar } from '../middlewares/calendar-middleware.js';
import { authorizeEvent } from '../middlewares/event-middleware.js';
import { eventCreateSchema, eventUpdateSchemas, calendarParamsSchema, eventParamsSchema, eventQuerySchema } from '../validators/event-validator.js';

const router = express.Router({ mergeParams: true });

router.use(validate(calendarParamsSchema, 'params'), authorizeCalendar());

router.post('/',
    authorizeEvent('create'),
    validate(eventCreateSchema),
    event.create);
router.get('/',
    validate(eventQuerySchema, 'query'),
    event.getAll);
router.get('/:event_id',
    validate(eventParamsSchema, 'params'),
    authorizeEvent(),
    event.get);
router.patch('/:event_id',
    validate(eventParamsSchema, 'params'),
    authorizeEvent('update'),
    validate(req => eventUpdateSchemas[req.event.type]),
    event.update);
router.delete('/:event_id',
    validate(eventParamsSchema, 'params'),
    authorizeEvent('delete'),
    event.delete);

export default router;
