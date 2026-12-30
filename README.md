# Himalayan FC Kinnaur

<img src="frontend/public/logo.png" alt="Himalayan FC Kinnaur logo" width="120">

The website of Himalayan FC Kinnaur, a football club from Reckong Peo, Kinnaur, Himachal Pradesh. It is built with React and Express.

**Live site:** https://himalayan-1-i8a4.onrender.com

## Features
- Club pages: Home, Our Club, Academy, Team, Fixtures, Results, Achievements, Training, Coaches, Schedule, Facilities and Contact
- Photo gallery that admins can update without changing code
- Instagram posts on the News page
- Jersey enquiry, membership, registration and community sign-up forms (no online payments)
- Sign up, login, password reset by email, profile and account settings
- Admin panel for members, form applications, gallery photos and new accounts
- Works on phones, tablets and computers

## Tech stack
| Part | Tools |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS 4, Redux Toolkit, React Router, React Hook Form, Zod, Framer Motion |
| Backend | Node.js, Express 5, MongoDB (Mongoose), Redis, JWT in httpOnly cookies |
| Services | Cloudinary (photos), Brevo (email), Behold (Instagram feed), Render (hosting) |

## Project structure
```
Backend/src/
  config/        database and Redis connections
  controllers/   account logic
  middleware/    sign-in and admin checks
  models/        database models
  routes/        API routes
  index.js       server entry point
frontend/
  public/        images
  src/
    components/  shared parts (header, footer and so on)
    data/        club.js: most club text and lists
    pages/       one file per page
```

## Setup
You need Node.js 20.19+ (or 22.12+), a MongoDB database and a Redis instance.

### Backend
```bash
cd Backend
npm install
cp .env.example .env   # then fill in the values
npm start
```

| Variable | Purpose |
|---|---|
| `PORT` | Server port, for example `4000` |
| `NODE_ENV` | `development` or `production` |
| `MONGO_URL` | MongoDB connection string |
| `JWT_KEY` | A long random secret for login tokens |
| `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASS` | Redis connection (all required) |
| `FRONTEND_URL` | Exact address of the frontend, with no `/` at the end. Used in password reset links |
| `EMAIL_USER` | Sender address verified in Brevo |
| `BREVO_API_KEY` | Brevo API key for password reset emails |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Gallery photo uploads |
| `BEHOLD_FEED_URL` | Behold feed address for Instagram posts |

Never commit your `.env` file or share these values.

### Frontend
```bash
cd frontend
npm install
npm run dev            # http://localhost:5173
```
In development the frontend uses `http://localhost:4000`. Set `VITE_API_URL` to use another backend.

## Updating content
| To change | Do this |
|---|---|
| Gallery photos | Sign in as an admin and open **Admin → Gallery** |
| Videos | Add YouTube video IDs to `videos` in `frontend/src/data/club.js` |
| Contact details, social links, partners, jerseys, plans, players, matches | Edit `frontend/src/data/club.js` |
| Achievements | Edit `frontend/src/pages/Achievement.jsx` |
| Images | Put them in `frontend/public` and use paths such as `/team.png` |

Code changes go live after you commit, push and Render redeploys. Gallery uploads appear without a redeploy.

## Deployment on Render

### Backend (Web Service)
| Setting | Value |
|---|---|
| Root directory | `Backend` |
| Build command | `npm install` |
| Start command | `npm start` |

Add all the backend variables, with `NODE_ENV=production`.

### Frontend (Static Site)
| Setting | Value |
|---|---|
| Root directory | `frontend` |
| Build command | `npm install && npm run build` |
| Publish directory | `dist` |

Under **Redirects/Rewrites**, add a rule so that reloading a page works:

| Source | Destination | Action |
|---|---|---|
| `/*` | `/index.html` | Rewrite |

If the frontend or backend address changes, update:
- `allowedOrigins` in `Backend/src/index.js`
- `FRONTEND_URL` on the backend
- `VITE_API_URL` on the frontend, or the address in `frontend/src/utils/axiosClient.js`

## API
### Accounts (`/user`)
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

### Other routes
| Method | Path | Access |
|---|---|---|
| POST | `/applications` | Public |
| GET | `/applications` | Admin |
| GET | `/gallery`, `/instagram` | Public |
| POST | `/gallery/sign`, `/gallery` | Admin |
| DELETE | `/gallery/:id` | Admin |
| GET | `/admin/stats` | Admin |
| PATCH | `/admin/users/:id/role` | Admin |
| DELETE | `/admin/users/:id`, `/admin/applications/:id` | Admin |


