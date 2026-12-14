import express from 'express';
import event from '../controllers/event-controller.js';
import validate from '../middlewares/validate-middleware.js';
import { authorizeCalendar } from '../middlewares/calendar-middleware.js';
import { authorizeEvent, authorizeEventRead } from '../middlewares/event-middleware.js';
import { eventCreateSchema, eventUpdateSchemas, calendarParamsSchema, eventParamsSchema, eventQuerySchema, occurrenceQuerySchema } from '../validators/event-validator.js';

const router = express.Router({ mergeParams: true });

router.use(validate(calendarParamsSchema, 'params'));

router.post('/',
    authorizeCalendar(),
    authorizeEvent('create'),
    validate(eventCreateSchema),
    event.create);
router.get('/',
    authorizeCalendar(),
    validate(eventQuerySchema, 'query'),
    event.getAll);
router.get('/:event_id',
    validate(eventParamsSchema, 'params'),
    validate(occurrenceQuerySchema, 'query'),
    authorizeEventRead,
    event.get);
router.patch('/:event_id',
    validate(eventParamsSchema, 'params'),
    validate(occurrenceQuerySchema, 'query'),
    authorizeCalendar(),
    authorizeEvent('update'),
    validate(req => eventUpdateSchemas[req.event.type]),
    event.update);
router.delete('/:event_id',
    validate(eventParamsSchema, 'params'),
    validate(occurrenceQuerySchema, 'query'),
    authorizeCalendar(),
    authorizeEvent('delete'),
    event.delete);

export default router;
