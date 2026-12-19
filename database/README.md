# Course Platform API and MySQL setup

## 1. Create the database

Run `database/course_platform.sql` in MySQL Workbench. The script seeds the current 180 sample courses and five demo accounts. It drops and recreates its tables each time, so rerunning it clears registrations.

## 2. Configure the API

Copy `server/.env.example` to `server/.env`, set your MySQL password, and replace `JWT_SECRET` with a long random value. The configured database name is `course_registration`. The API connects to MySQL on `localhost:3306` by default.

## 3. Start the services

From this project folder, use two terminals:

- `npm run api` starts the Express API on port 3001.
- `npm run dev` starts the React app on port 5173.

The app reads courses and stores login and registration data through the API. API endpoints include health, login, course listing and admin course management, student registration, and admin registration lookup/cancellation. Admin endpoints require an admin login. Existing sample passwords are demo-only. On first successful login, the API upgrades the seeded plaintext password to a bcrypt hash.

Do not commit `server/.env`; it contains database credentials and the JWT signing secret.
