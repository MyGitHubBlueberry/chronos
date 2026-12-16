# Chronos

Chronos is a time planner for meetings, tasks, and reminders. Users can create
calendars, share them with other people, and manage events together.

## Current status

The backend can create, read, update, and delete calendars and events. It has
permissions, categories, invitations, filters, recurring events, and
notifications. It can change or cancel one event in a series.

The frontend has authentificaton and invitation pages covering different edgecases,
home pages, which include calendar, global notifications and global settings, and
calendar pages, which calendar settings, event views and calendar scoped notifications.

## Screenshots

Here are some screenshots from our application.

| Mobile | Desktop |
| --- | --- |
| ![Mobile Registration](./docs/screenshots/register-mobile.png) | ![Desktop Registration](./docs/screenshots/register-desktop.png) |
| ![Mobile Login](./docs/screenshots/login-mobile.png) | ![Desktop Login](./docs/screenshots/login-desktop.png) |
| ![Mobile Calendars](./docs/screenshots/calendars-mobile.png) | ![Desktop Calendars](./docs/screenshots/calendars-desktop.png) |
| ![Mobile Calendar Month View](./docs/screenshots/calendar-month-mobile.png) | ![Desktop Calendar Month View](./docs/screenshots/calendar-month-desktop.png) |
| ![Mobile Calendar Agenda View](./docs/screenshots/calendar-agenda-mobile.png) | ![Desktop Calendar Agenda View](./docs/screenshots/calendar-agenda-desktop.png) |
| ![Mobile Calendar Settings](./docs/screenshots/calendar-settings-mobile.png) | ![Desktop Calendar Settings](./docs/screenshots/calendar-settings-desktop.png) |
| ![Mobile Notifications](./docs/screenshots/notifications-mobile.png) | ![Desktop Notifications](./docs/screenshots/notifications-desktop.png) |
| ![Mobile Settings](./docs/screenshots/settings-mobile.png) | ![Desktop Settings](./docs/screenshots/settings-desktop.png) |

## Stack

- Frontend: React and Vite.
- Backend: Node.js and Express.
- Database: MongoDB and Mongoose.
- Other tools: Docker Compose, Zod, RRule, Luxon and Nodemailer.

## Requirements

Install Git and Docker with Docker Compose. With Docker installed, you do not need
to have Node.js or MongoDB on your computer.

## Run locally

1. Clone the repository and open its root folder:

// TODO: change the path for private repo
   ```sh
   git clone https://github.com/MyGitHubBlueberry/chronos.git
   cd chronos
   ```

2. Copy `.env.example` to `.env`. 
   - In PowerShell:
   ```powershell
   Copy-Item .env.example .env
   ```
   - In Bash:
   ```bash
   cp .env.example .env
   ```

3. Set `MONGO_ROOT_USERNAME`, `MONGO_ROOT_PASSWORD`, and `JWT_SECRET` in `.env`. 
   This step is optional, default values are already set.
4. Start the services:

   ```sh
   docker compose up --build
   ```

Open the frontend at <http://localhost:5173>.
Check the backend at <http://localhost:3000/health>.
Register an account, open the confirmation link from the test email, then log in.
Alternatively, use a dev button to bypass email verification.

For live updates during development, use `docker compose up --build --watch`.
To stop the services, run `docker compose down`.

## Test email

Set `ETHEREAL_USER` and `ETHEREAL_PASS` in `.env` or use the defaults.
Check test messages in [Ethereal](https://ethereal.email/). `FRONTEND_PUBLIC_URL` sets the base address
for email links. Its default value is `http://localhost:5173`.

## Production setup

The repository includes production Docker targets:

```sh
docker compose -f compose.yaml -f compose.prod.yaml up --build
```
## Documentation

- [Development process and next steps](docs/development-process.md)
- [How the application works](docs/how-it-works.md)
