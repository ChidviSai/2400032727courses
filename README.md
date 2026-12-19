# Course Registration Platform

A React and Vite course registration app with an Express API and MySQL persistence. It supports student login and course registration, saved drafts and submissions, and admin course and registration management.

## Requirements

- Node.js and npm
- MySQL Server and MySQL Workbench

## Database setup

1. In MySQL Workbench, execute `database/course_platform.sql`. It creates the `course_registration` schema and imports the sample courses, students, admins, schedules, and instructors.
2. The SQL file drops and recreates its tables when run. Reimporting it resets existing registrations.

## API setup

1. Copy `server/.env.example` to `server/.env`.
2. Set the MySQL host, port, username, password, and a private random `JWT_SECRET` in `server/.env`.
3. Start the API with `npm run api` (default: `http://localhost:3001`).

## Frontend setup

In another terminal, run `npm run dev`. Open the Vite URL shown in the terminal. Vite proxies `/api` requests to the API server.

## Demo accounts

The SQL seed includes three demo student logins and two admin logins. Their demo passwords are in `src/data/SampleUsers.js`; replace them before real use. On first successful login, the API upgrades a seed password to a bcrypt hash.

## API routes

- `GET /api/health`
- `POST /api/auth/login`
- `GET /api/courses`
- `POST /api/courses`, `PUT /api/courses/:id`, `DELETE /api/courses/:id` (admin)
- `GET /api/registrations/me`, `PUT /api/registrations/me` (signed-in user)
- `GET /api/admin/registrations`, `GET /api/admin/registrations/:studentId`, `DELETE /api/admin/registrations/:studentId` (admin)
