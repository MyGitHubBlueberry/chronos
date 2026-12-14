# Chronos

Chronos is a time planner for meetings, tasks, and reminders. Users can create
calendars, share them with other people, and manage events together.

## Current status

The backend can create, read, update, and delete calendars and events. It has
permissions, categories, invitations, filters, recurring events, and
notifications. It can change or cancel one event in a series.

The frontend has account pages and shared UI components. The calendar page is
still a placeholder.

## Screenshots

These are real pages from the current frontend. They show the account interface,
not a completed calendar.

![Chronos login page](docs/screenshots/login.png)

![Chronos registration page](docs/screenshots/register.png)

## Stack

- Frontend: React and Vite.
- Backend: Node.js and Express.
- Database: MongoDB and Mongoose.
- Other tools: Docker Compose, Zod, RRule, and Nodemailer.

## Requirements

Install Git and Docker with Docker Compose. With Docker, you do not need to
install Node.js or MongoDB on your computer.

## Run locally

1. Clone the repository and open its root folder:

   ```sh
   git clone https://github.com/MyGitHubBlueberry/chronos.git
   cd chronos
   ```

2. Copy `.env.example` to `.env`. In PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Set `MONGO_ROOT_USERNAME`, `MONGO_ROOT_PASSWORD`, and `JWT_SECRET` in `.env`.
4. Start the services:

   ```sh
   docker compose up --build
   ```

Open the frontend at <http://localhost:5173>.
Check the backend at <http://localhost:3000/health>.
Register an account, open the confirmation link from the test email, then log in.
Known account setup issues are listed in the development notes.

For live updates during development, use `docker compose up --build --watch`.
To stop the services, run `docker compose down`.

## Test email

Set `ETHEREAL_USER` and `ETHEREAL_PASS` in `.env`. Check test messages in
[Ethereal](https://ethereal.email/). `FRONTEND_PUBLIC_URL` sets the base address
for email links. Its default value is `http://localhost:5173`.

## Production setup

The repository includes production Docker targets:

```sh
docker compose -f compose.yaml -f compose.prod.yaml up --build
```

Nginx routing for the API and frontend pages still needs to be configured and
checked before this setup is ready for use.

## Documentation

- [Development process and next steps](docs/development-process.md)
- [How the application works](docs/how-it-works.md)
- [LinkedIn post draft](docs/share-draft.md)
- [Database plan](docs/db-schema.dbml)
