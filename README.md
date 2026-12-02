# HandFit — Frontend

HandFit is a fitness web app that turns training into a level-based journey: users sign up, set their goals, and work through workout levels while their XP, streaks and weekly progress are tracked.

This repository is the **frontend** of the HandFit microservices project. It talks to the backend services (auth, users, training, media) through the API gateway.

![HandFit home page](docs/screenshots/home.jpg)

## Screenshots

### Home

The landing page: a full-screen video hero, the feature showcase and the FAQ.

![Home page features section](docs/screenshots/home-features.png)

### About Us

![About Us page](docs/screenshots/about-us.png)

### Trainings

The signed-in dashboard: total XP, completed workouts, current level, and the grid of training levels (locked levels unlock as the user progresses).

![Trainings dashboard](docs/screenshots/trainings.png)

### Profile & settings

The profile header with goal and join date, key stats, progress rings for the daily, weekly and monthly goals, and the user's training settings. From here users can edit their account or delete it.

![Profile page](docs/screenshots/profile.png)

## Features

- **Authentication**: sign up and log in against the auth service. Protected pages (`/trainings`, `/profile`) redirect guests to `/auth`.
- **Onboarding**: after sign-up, users fill in age, weight, height, sex, training goal and workouts per week.
- **Training levels**: levels are generated from the available workouts (3 exercises per level), each with a difficulty and an XP reward.
- **Workout player** (`/trainings/[id]`): video per exercise, a 60-second timer, start / pause / stop controls and level completion with XP.
- **Profile dashboard**: stats, progress toward goals, training settings, editing the profile and avatar, and deleting the account.
- **Responsive UI**: desktop navigation tabs and a mobile drawer, with subtle motion that respects the user's "reduce motion" setting.

## Tech stack

| Area      | Tools                                                  |
| --------- | ------------------------------------------------------ |
| Framework | Next.js 14 (App Router), React 18, TypeScript          |
| UI        | Chakra UI v2, Tailwind CSS, Framer Motion, React Icons |
| Data      | TanStack Query, Axios, Zustand                         |

## Project structure

The code is organized by **feature**: routes in `src/app` stay thin, and each feature owns its components, hooks, API calls and types.

```
src/
├─ app/          Next.js routes only; each page.tsx renders one feature page
├─ features/
│  ├─ home/      landing page sections and their data
│  ├─ about/     About Us page
│  ├─ pricing/   pricing plans
│  ├─ auth/      AuthProvider, login and signup forms, auth hooks
│  ├─ profile/   profile dashboard, onboarding, edit and delete account
│  └─ trainings/ levels overview and the workout player
├─ layouts/      app shell, public navbar, dashboard navbar, footer
├─ providers/    React Query, Chakra, motion and auth providers
└─ shared/       shared UI pieces, HTTP client, config, theme, helpers
```

## Getting started

Requirements: Node.js 18+ and Yarn. The backend services need to be running (see the links below): the API gateway on `http://localhost:5001` and the nginx media service on `http://localhost:80`.

```bash
yarn install
yarn dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Script       | What it does                 |
| ------------ | ---------------------------- |
| `yarn dev`   | Start the development server |
| `yarn build` | Build for production         |
| `yarn start` | Run the production build     |
| `yarn lint`  | Run ESLint                   |

**Configuration**

- **API address:** set in `src/shared/config/api.config.ts` (`http://localhost:5001` by default).
- **Media server:** the workout videos' base URL can be overridden with the `NEXT_PUBLIC_NGINX_URL` environment variable.

## How it connects to the backend

1. The user signs up or logs in. The auth service returns a JWT.
2. The token is stored on the client and sent as `Authorization: Bearer <token>` with API requests.
3. Profile and training data come from the training service through the API gateway.
4. Images and workout videos are served by the nginx media service.

## Related repositories

- `nginx-service`: https://github.com/monokkai/Fitness-Site-Nginx-Service
- `auth-service`: https://github.com/monokkai/Fitness-Site-Auth-Service
- `training-service`: https://github.com/monokkai/Fitness-Site-Training-Service
- `users-service`: https://github.com/monokkai/Fitness-Site-Users-Service
- `frontend`: https://github.com/monokkai/Fitness-Site-Front 📍 you are here

## Useful commands

- `docker exec -it auth-db mysql -u root -phandfit_root`: open the MySQL shell of the auth database
- `docker exec auth-db mysql -uhandfit_user -phandfit_pass -e "USE handfit_db; SELECT UserId, Username, Email, CreatedAt, LastLoginAt, IsActive FROM Users;"`: list the users in the database
