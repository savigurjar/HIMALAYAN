# Himalayan FC Kinnaur

<img src="frontend/public/club-logo.jpg" alt="Himalayan FC Kinnaur logo" width="120">

The website of Himalayan FC Kinnaur, a football club. It has club news, fixtures and results, team and gallery pages, a jersey enquiry page, membership and registration forms, and user accounts.

## Features
- Home, Our Club, Fixtures, Results, Our Team, News and Gallery pages
- Fixture filter by competition and calendar download
- Jersey enquiry, membership, registration and community sign-up forms (no online payments)
- Sign up, login, password reset, profile and account settings

The dashboard, admin panel and some older pages still show sample data.

## Tech stack
- **Frontend:** React 19, Vite, Tailwind CSS 4, Redux Toolkit, React Router, React Hook Form, Zod, Framer Motion
- **Backend:** Node.js, Express 5, MongoDB (Mongoose), Redis, JWT in httpOnly cookies, Nodemailer

## Editing content
Club details, matches, news, players, jerseys, plans and gallery entries are in `frontend/src/data/club.js`. Put images in `frontend/public` and use paths such as `/team.jpg`. Commit and redeploy to publish changes.

## Setup
You need Node.js 20.19+ (or 22.12+), a MongoDB database and a Redis instance.

### Backend
```bash
cd Backend
npm install
cp .env.example .env   # then fill in the values (see below)
npm start
```

| Variable | Purpose |
|---|---|
| `PORT` | Server port, for example `4000` |
| `NODE_ENV` | `development` or `production` |
| `MONGO_URL` | MongoDB connection string |
| `JWT_KEY` | A long random secret for login tokens |
| `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASS` | Redis connection (all required) |
| `EMAIL_USER`, `EMAIL_PASS` | Account that sends password reset emails |
| `FRONTEND_URL` | Exact address of the frontend |

### Frontend
```bash
cd frontend
npm install
npm run dev            # http://localhost:5173
```
The frontend uses `http://localhost:4000` in development. Set `VITE_API_URL` to use another backend.

## Deployment
- **Backend:** set all the variables above, with `NODE_ENV=production`. Start command: `npm start`.
- **Frontend:** set `VITE_API_URL` to your backend address before building (`npm run build`, output in `dist`). Without it, the built site uses the address in `frontend/src/utils/axiosClient.js`.
- The frontend host must rewrite all paths to `index.html`.

## API (account routes under `/user`)
| Method | Path | Access |
|---|---|---|
| POST | `/signup`, `/login` | Public |
| POST | `/forgot-password`, `/reset-password/:token` | Public |
| GET | `/check`, `/getProfile` | Signed in |
| POST | `/logout`, `/change-password` | Signed in |
| PUT | `/updateProfile` | Signed in |
| DELETE | `/deleteProfile` | Signed in |
| GET | `/admin/users` | Admin |
| POST | `/admin/signup` | Admin |

To make the first admin, change that user's `role` to `admin` in MongoDB.

### Forms
| Method | Path | Access |
|---|---|---|
| POST | `/applications` | Public |
| GET | `/applications` | Admin |
