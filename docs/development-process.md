# Development process

These notes use the brief, code, and Git history up to `78a1696` on 14 December
2026. They describe recorded results, not private team discussions.

## Engage

The goal is a simple planner for meetings, tasks, and reminders. It needs
personal and shared calendars, holiday dates, and account access.

Result: the basic scope is defined. Users must be able to create events from
the calendar or a separate page. Extra features come after the basic flow.

## Investigate

The first plan was a database diagram (`122f4e7`), followed by the backend and
Docker setup (`bd3278d`). The current design uses these tools:

| Choice | Purpose in this project |
| --- | --- |
| MongoDB and Mongoose | Store and structure the data. |
| Docker services | Run each part separately. |
| Zod | Check input before saving. |
| Permissions | Control member actions. |
| RRule | Calculate repeated dates. |

Result: a data plan and service structure were created. These are decisions
visible in the code; no separate research notes are available.

## Act

| Date | Work recorded in Git | Example commit |
| --- | --- | --- |
| 8-11 November | Started the project, database plan, backend, and Docker setup. | `122f4e7`, `bd3278d` |
| 17-20 November | Added MongoDB, the frontend setup, and data models. | `1888e31`, `3dee8e2`, `7b7611c` |
| 21 November-3 December | Added account actions, test email, and default calendars. | `dc15198`, `d0b9db8`, `f040dec` |
| 4-10 December | Built UI components, account pages, calendar permissions, events, and invitations. | `274f490`, `68b3a94`, `4b61a68` |
| 10-13 December | Added categories, filters, and notifications. | `df6d5b1`, `a505a66`, `6c4062b` |
| 14 December | Added recurring events, changes to one occurrence, and relative reminders. | `3010dc9`, `89404f6`, `78a1696` |

Result: the main API flows and account pages are implemented. The calendar
interface and the full integration check are still unfinished.

## What the current code shows

A date change can affect both the calendar and a reminder. A shared date
service helps keep them consistent. A model field also needs validation and
controller logic before it becomes a working feature. Reminder anchors are
one example of this.

## Next steps

Fix these backend issues first:

1. Return the holiday array when reading from the cache.
2. Use the correct email preset when sending a confirmation email again.
3. Make account setup safe to retry if calendar creation fails.
4. Load holidays for later years.

Calendar preferences now prevent users from hiding the main calendar.

Then finish the calendar and invitation pages, check MongoDB and email flows,
and configure production Nginx routing.

## Document and Share

The documents cover setup, stage results, and program flow. The README includes
real account screenshots. Add calendar screenshots when that interface is ready.

A [LinkedIn draft](share-draft.md) is available for the Share stage. It is not
published. The team should review it and choose a real screenshot before posting.
