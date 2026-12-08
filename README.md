# Aurora CS Course Scheduler — Milestone 3

The course scheduler uses a React/Vite client, an Express course API, an Express authentication API, and the team MySQL database. The course API serves shared course data and per-user completions. The AuthServer registers users and issues JWT access tokens; the course API verifies those tokens on protected routes.

## Current implementation status

The repository includes the AuthServer, JWT middleware, protected completion and course-write routes, the hashed-user seed script, and `Project_3700_26/Server/requests.http`. The React client includes login and registration pages, a protected home route, token storage and authorization headers, and login/logout navigation. Before submission, run the HTTP request walkthrough below, verify separate completion histories for two students, and confirm the setup from a fresh clone.

## Requirements

- Node.js and npm
- Access to your team's MySQL database
- Three terminal windows for the AuthServer, course API, and Vite client

## 1. Set up the database

Use phpMyAdmin or a MySQL client to select your team database.

### New or intentionally reset database

Run these files in order:

1. `Project_3700_26/Server/sql/schema.sql`
2. `Project_3700_26/Server/sql/seed.sql`

`schema.sql` drops and recreates the project tables. Only run it when creating or intentionally resetting the project database. `seed.sql` inserts the course catalog and prerequisite data.

After this setup, run the password-hash migration below before seeding the test accounts.

### Existing Milestone 2 database

Keep your existing courses and completions. Do not run the destructive schema file against this database.

### Add password hashes

For either database setup path, run this SQL once after the `users` table exists and before running `seed.js`:

```sql
ALTER TABLE users ADD COLUMN password_hash VARCHAR(60) NOT NULL AFTER username;
```

## 2. Configure the AuthServer

Generate one random secret and use the same value in both server environment files. From a terminal with Node.js available, run:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Create `Project_3700_26/auth-server/.env`:

```ini
PORT=3001
ACCESS_TOKEN_SECRET=paste_the_generated_secret_here
DB_HOST=your_database_host
DB_USER=your_team_username
DB_PASSWORD=your_team_password
DB_NAME=your_team_database
```

## 3. Configure the course API

Create `Project_3700_26/Server/.env` with the same database credentials and exact same token secret:

```ini
PORT=3002
ACCESS_TOKEN_SECRET=paste_the_same_generated_secret_here
DB_HOST=your_database_host
DB_USER=your_team_username
DB_PASSWORD=your_team_password
DB_NAME=your_team_database
CLIENT_ORIGIN=http://localhost:5173
```

The AuthServer signs tokens with `ACCESS_TOKEN_SECRET`; the course API uses it to verify them. Never commit either `.env` file or a real secret.

## 4. Seed the three student accounts

The seed script creates `student1`, `student2`, and `student3` with bcrypt-hashed versions of the sample password `password123`. Run it from the AuthServer directory so it loads that directory's `.env`:

```powershell
cd Project_3700_26\auth-server
npm install
node util/seed.js
```

**Warning:** `seed.js` deletes all rows in `users` before inserting the three test accounts. Because completions are linked to users with cascading deletes, this also clears completion history. Run it only when that reset is intended. Use `/register` to add users during normal app use.

## 5. Configure the React client

Create `Project_3700_26/.env`:

```ini
VITE_API_BASE_URL=http://localhost:3002
VITE_AUTH_URL=http://localhost:3001
```

The course API endpoints are under `/api` (for example, `http://localhost:3002/api/courses` and `http://localhost:3002/api/completions`). The AuthServer endpoints are `/register` and `/login`.

## 6. Install dependencies and start all three programs

Open three terminals from the repository root.

**Terminal 1 — AuthServer**

```powershell
cd Project_3700_26\auth-server
npm install
npm run dev
```

AuthServer runs at `http://localhost:3001`.

**Terminal 2 — course API**

```powershell
cd Project_3700_26\Server
npm install
npm run dev
```

The course API runs at `http://localhost:3002`.

**Terminal 3 — React client**

```powershell
cd Project_3700_26
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. Keep all three programs running while using the app.

## Route access

| API route | Access |
| --- | --- |
| `GET /api/courses` | Public; course data is shared |
| `GET /api/completions` | Requires a valid bearer token; returns the signed-in user's completions |
| `PUT /api/completions` | Requires a valid bearer token; saves that user's completions |
| `POST /api/courses` | Requires a valid bearer token |
| `PUT /api/courses/:id` | Requires a valid bearer token |
| `DELETE /api/courses/:id` | Requires a valid bearer token |
| `POST /register` | Creates an account with a bcrypt-hashed password |
| `POST /login` | Checks credentials and returns a JWT valid for one hour |

Protected course API requests must include `Authorization: Bearer <token>`. The token's user ID determines which completion history is read or updated. SQL queries use placeholders for user-supplied values.

## HTTP request walkthrough

Use `Project_3700_26/Server/requests.http` with a REST client such as the VS Code REST Client extension. Register or log in to get a token, then replace `YOUR_TOKEN_HERE` in the protected requests with that token. The file covers registration, login, missing-token failures, and authorized completion and course-write requests. Use disposable test data when demonstrating course creation and deletion.

**Review the delete request before sending it:** the current authorized DELETE example targets course ID `1`, which is a real seeded course. Change it to the ID of a disposable course created for the test. The registration example also reuses the username `testuser`; after it succeeds once, use a new username for another successful registration test or expect a `409 Username already taken` response.

## Presentation checklist

1. Log in as `student1`, mark a course complete, and show the progress summary.
2. Log out, log in as `student2`, and show that the completion history is separate.
3. Mark a course complete as `student2` and show the updated summary.
4. Log out and confirm that the protected home page redirects to login.
5. Walk through `requests.http` and show the expected response for each request.
6. Explain how the AuthServer issues a JWT and how the course API verifies it. Both partners should speak during this portion.

## GitHub submission

Complete and push the final milestone work on the `milestone3` branch. Submit the GitHub repository URL and branch name (`milestone3`) on Brightspace. Both partners submit the same repository URL. Before submitting, verify the setup from a fresh clone using only the steps in this README.
