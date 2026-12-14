# How the application works

## Main parts

React calls the Express API. The backend uses Mongoose to read and save MongoDB
data.

- Routers choose an action.
- Middleware checks access.
- Validators check input.
- Controllers return results.
- Services handle email, holidays, and repeated dates.

## Accounts and calendars

1. Registration sends a login, email, password, country, and time zone.
2. The backend saves a password hash and sends a confirmation link.
3. Confirmation creates the main and holiday calendars.
4. Login returns access and refresh tokens.

Users can create more calendars and change their name, description, and color.
Personal preferences store visibility, color, and notification settings.
Member permissions control editing and sharing. Deleting an allowed calendar
removes its events and related data too.

## Invitations

1. A user with permission creates an invitation. The backend saves a token hash
   and can email a link.
2. The recipient logs in and accepts or declines.
3. The backend checks the recipient, expiry date, and sender's rights.
4. Acceptance adds a calendar member or event attendee. Declining adds nobody.

Frontend invitation pages are not ready yet.

## Password recovery and sessions

1. The user requests a reset with an email address.
2. For an existing account, the backend saves an expiring token hash and emails
   a link. The response does not reveal if the account exists.
3. A valid token allows a new password. The backend hashes it and clears the token.

Refresh tokens renew access tokens. Logout revokes the refresh token.

## Holidays

Confirmation loads holidays for the user's country and the current year.
The backend checks the cache by country and year. If empty, it calls an external
API and caches the result. It saves holidays as all-day events.

The cache return type needs a fix. Loading another year when the user opens it
is planned, but not implemented.

## Events

Every event has a title, start date, author, and calendar:

- Arrangement: a meeting or activity with a duration.
- Task: work that can be marked as done.
- Reminder: a notification at a chosen or calculated time.

The API checks permissions for changes. Lists support date, type, and category
filters. Categories have names and colors.

## Recurring events

RRule calculates dates from a series rule. An occurrence is one event in the
series. A modification changes or cancels it. `occurrence_start_at` keeps its
original date after a move. Lists apply overrides and skip cancelled dates.
Deleting a modification restores the original occurrence.

The API uses `scope`: `this` changes one occurrence; `all` changes the series;
`this_and_future` splits the series for an edit or ends it early for a deletion.

## Reminders and notifications

The job runs every minute for active calendars. It creates internal notifications.
An absolute reminder uses its own `start_at`. A relative one uses a related
event's start or end, with an offset in minutes, hours, or days. For example:
10 minutes before a meeting.

A relative reminder targets one occurrence, follows its changed dates, and
skips it when cancelled. Notification keys help prevent duplicate delivery.

## Validation and errors

Protected requests need a valid access token. Input and permissions are checked
before saving. Errors return JSON: 400 for invalid input, 401 for authentication,
403 for access, 404 for missing items, and 409 for conflicts.

The handler logs failures. Unexpected errors return a general 500 message.
Account forms show field or request errors so the user can correct them.

## Current limits

The calendar interface is unfinished. See [Next steps](development-process.md#next-steps)
for known issues. The full flow and production setup still need a check.
