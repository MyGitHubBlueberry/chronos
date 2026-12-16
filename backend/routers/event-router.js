import express from 'express';
import modificationRouter from './event-modification-router.js';
import event from '../controllers/event-controller.js';
import validate from '../middlewares/validate-middleware.js';
import { authorizeCalendar, authorizeSelf } from '../middlewares/calendar-middleware.js';
import { either } from '../middlewares/compose-middleware.js';
import { authorizeEvent, authorizeEventRead } from '../middlewares/event-middleware.js';
import { eventCreateSchema, eventUpdateSchemas, calendarParamsSchema, eventParamsSchema, eventAttendeeParamsSchema, eventQuerySchema, occurrenceQuerySchema, occurrenceScopeQuerySchema } from '../validators/event-validator.js';
import { modificationUpdateSchema } from '../validators/event-modification-validator.js';
import RecurrenceEditScopes from '../models/recurrenceEditScopes.js';
import CalendarPermissions from '../models/calendarPermissions.js';

const router = express.Router({ mergeParams: true });

router.use(validate(calendarParamsSchema, 'params'));
router.use('/:event_id/modifications', modificationRouter);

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
router.get('/:event_id/reminders',
  validate(eventParamsSchema, 'params'),
  authorizeEventRead,
  event.listReminders);
router.patch('/:event_id',
  validate(eventParamsSchema, 'params'),
  validate(occurrenceScopeQuerySchema, 'query'),
  authorizeCalendar(),
  authorizeEvent('update'),
  validate(req => req.event.recurrence && req.validatedQuery.scope === RecurrenceEditScopes.This
    ? modificationUpdateSchema : eventUpdateSchemas[req.event.type]),
  event.update);
router.delete('/:event_id',
  validate(eventParamsSchema, 'params'),
  validate(occurrenceScopeQuerySchema, 'query'),
  authorizeCalendar(),
  authorizeEvent('delete'),
  event.delete);
router.delete('/:event_id/attendees/:user_id',
  validate(eventAttendeeParamsSchema, 'params'),
  validate(occurrenceQuerySchema, 'query'),
  either(authorizeSelf('user_id'), authorizeCalendar(CalendarPermissions.CanInviteUsers)),
  authorizeEvent('read'),
  event.removeAttendee);

export default router;
