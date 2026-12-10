import express from 'express';
import eventRouter from './event-router.js';

import authenticateToken from '../middlewares/auth-middleware.js';
import calendar from '../controllers/calendar-controller.js'
import validate from '../middlewares/validate-middleware.js';
import paginate from '../middlewares/pagination-middleware.js';
import { either } from '../middlewares/compose-middleware.js';
import { calendarCreateSchema, calendarUpdateSchema, memberPermissionsSchema, memberPreferencesSchema, inviteCreateSchema } from '../validators/calendar-validator.js';
import { authorizeCalendar, authorizeCalendarOwner, authorizeSelf } from '../middlewares/calendar-middleware.js';

const router = express.Router();

router.use(authenticateToken);
router.use('/:id/events', eventRouter);

router.post("/create",
  validate(calendarCreateSchema),
  calendar.create);
router.get("/:id",
  authorizeCalendar(), //anyone who belongs to the calendar
  calendar.get);
router.get("/",
  paginate(),
  calendar.getAll);
router.patch("/:id",
  authorizeCalendar('can_edit_calendar'), //todo: use permission object?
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
  authorizeCalendar('can_manage_members'),
  validate(memberPermissionsSchema),
  calendar.changeMemberPermissions);
router.delete("/:id/members/:member_id",
  either(authorizeSelf(), authorizeCalendar('can_manage_members')),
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
  authorizeCalendar('can_invite_users'),
  paginate(),
  calendar.getInvites);
router.post("/:id/invites",
  authorizeCalendar('can_invite_users'),
  validate(inviteCreateSchema),
  calendar.invite); // create invite (targeted or join-link)
router.delete("/:id/invites/:invite_id",
  authorizeCalendar('can_invite_users'),
  calendar.deleteInvite);

export default router;
