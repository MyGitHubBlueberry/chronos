import express from 'express';

import authenticateToken from '../middlewares/auth-middleware.js';
import calendar from '../controllers/calendar-controller.js'
import validate from '../middlewares/validate-middleware.js';
import { calendarCreateSchema, calendarUpdateSchema } from '../validators/calendar-validator.js';
import { authorizeCalendar, authorizeCalendarOwner } from '../middlewares/calendar-middleware.js';

const router = express.Router();

router.use(authenticateToken);

router.post("/create",
    validate(calendarCreateSchema),
    calendar.create);
router.get("/:id",
    authorizeCalendar(), //anyone who belongs to the calendar
    calendar.get);
router.get("/",
    calendar.getAll);

router.patch("/:id",
    authorizeCalendar('can_edit_calendar'), //todo: use permission object?
    validate(calendarUpdateSchema),
    calendar.update);

// router.post("/:id/members") //add members
// router.get("/:id/members") //get members
// router.delete("/:id/members") //delete yourself
// router.get("/:id/members/:member_id") //get member
// router.patch("/:id/members/:member_id") //manager member permissions
// router.delete("/:id/members/:member_id") //delete member
//
// router.patch("/:id/archive") //owner only
// router.get("/:id/preferences"),
// router.patch("/:id/preferences")"
// router.post("/:id/invites")// create invite (targeted or join-link), can_invite_users
// router.get("/:id/invites")
// router.delete("/:id/invites")
router.delete("/:id",
    authorizeCalendarOwner(),
    calendar.delete);

export default router;
