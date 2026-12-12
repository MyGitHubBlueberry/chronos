import express from 'express';
import eventRouter from './event-router.js';
import categoryRouter from './category-router.js';

import authenticateToken from '../middlewares/auth-middleware.js';
import calendar from '../controllers/calendar-controller.js'
import validate from '../middlewares/validate-middleware.js';
import paginate from '../middlewares/pagination-middleware.js';
import { either } from '../middlewares/compose-middleware.js';
import { calendarCreateSchema, calendarUpdateSchema, calendarQuerySchema, memberPermissionsSchema, memberPreferencesSchema, inviteCreateSchema } from '../validators/calendar-validator.js';
import { inviteQuerySchema } from '../validators/invite-validator.js';
import { authorizeCalendar, authorizeCalendarOwner, authorizeSelf } from '../middlewares/calendar-middleware.js';
import CalendarPermissions from '../models/calendarPermissions.js';

const router = express.Router();

router.use(authenticateToken);
router.use('/:id/events', eventRouter);
router.use('/:id/categories', categoryRouter);

router.post("/create",
  validate(calendarCreateSchema),
  calendar.create);
router.get("/:id",
  authorizeCalendar(), //anyone who belongs to the calendar
  calendar.get);
router.get("/",
  validate(calendarQuerySchema, 'query'),
  paginate(),
  calendar.getAll);
router.patch("/:id",
  authorizeCalendar(CalendarPermissions.CanEditCalendar),
  validate(calendarUpdateSchema),
  calendar.update);
router.delete("/:id",
  authorizeCalendarOwner(),
  calendar.delete);

router.get("/:id/members",
  authorizeCalendar(),
  paginate(),
  calendar.getMembers);
router.get("/:id/members/:member_id",
  authorizeCalendar(),
  calendar.getMember);
router.patch("/:id/members/:member_id",
  authorizeCalendar(CalendarPermissions.CanManageMembers),
  validate(memberPermissionsSchema),
  calendar.changeMemberPermissions);
router.delete("/:id/members/:member_id",
  either(authorizeSelf(), authorizeCalendar(CalendarPermissions.CanManageMembers)),
  calendar.removeMember);

router.post("/:id/archive",
  authorizeCalendarOwner(),
  calendar.archive);
router.delete("/:id/archive",
  authorizeCalendarOwner(),
  calendar.unarchive);
router.get("/:id/preferences",
  authorizeCalendar(),
  calendar.getPreferences);
router.patch("/:id/preferences",
  authorizeCalendar(),
  validate(memberPreferencesSchema),
  calendar.editPreferences);

router.get("/:id/invites",
  authorizeCalendar(CalendarPermissions.CanInviteUsers),
  validate(inviteQuerySchema, 'query'),
  paginate(),
  calendar.getInvites);
router.post("/:id/invites",
  authorizeCalendar(CalendarPermissions.CanInviteUsers),
  validate(inviteCreateSchema),
  calendar.invite); // create invite (targeted or join-link)
router.delete("/:id/invites/:invite_id",
  authorizeCalendar(CalendarPermissions.CanInviteUsers),
  calendar.deleteInvite);

export default router;
