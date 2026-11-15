# Task Manager — Frontend

Angular client for a task management app. Users sign up, log in with JWT authentication, and see their tasks.

The API lives in a separate repository: **[task-manager-backend](https://github.com/Carlou134/task-manager-backend)**.

![Task Manager login screen](docs/Images/task-manager.png)

## Tech stack

- [Angular 18](https://angular.dev) (standalone components)
- [Angular Material](https://material.angular.io) + CDK
- RxJS
- Jasmine + Karma for unit tests
- [pnpm](https://pnpm.io) as the package manager

## Features

- **Authentication**: login against the backend, JWT stored in `localStorage`.
- **Auth interceptor**: attaches `Authorization: Bearer <token>` to every outgoing HTTP request. On a `401` response (except from the login endpoint) it clears the session and redirects to `/login`.
- **Route guard**: `authGuard` protects `/home` and redirects to `/login` when the token is missing or expired (based on the JWT `exp` claim).
- **User registration**.
- **Task list**: shows the tasks with name, description, priority (Low / Medium / High), status and creation date.

## Project structure

```
src/
├── app/
│   ├── core/
│   │   ├── guards/         # auth.guard (protects private routes)
│   │   ├── interceptors/   # auth.interceptor (JWT header)
│   │   ├── models/         # Task, User, LoginRequest, AuthResponse, ApiError...
│   │   └── services/       # login, user, task (HTTP clients)
│   ├── features/
│   │   ├── auth/login/     # Login page
│   │   ├── User/register-user/  # Sign-up page
│   │   └── task/task/      # Task list page
│   ├── shared/navbar/      # Toolbar
│   ├── app.routes.ts
│   └── app.config.ts
└── environments/
    └── environment.ts      # apiUrl
```

## Routes

| Path        | Page          |
| ----------- | ------------- |
| `/`         | → `/login`    |
| `/login`    | Login         |
| `/register` | Register user |
| `/home`     | Task list (requires login) |

## Getting started

### Prerequisites

- Node.js 18.19+ (or 20+)
- pnpm (`corepack enable` picks up the version pinned in `package.json`)
- The [backend](https://github.com/Carlou134/task-manager-backend) running locally

### Install

```bash
pnpm install
```

### Configure the API URL

The frontend expects the backend at `https://localhost:7093/api` by default. Change it in [`src/environments/environment.ts`](src/environments/environment.ts) if your backend runs somewhere else:

```ts
export const environment = {
  production: false,
  apiUrl: 'https://localhost:7093/api'
};
```

### Run

```bash
pnpm start
```

Open `http://localhost:4200/`. The app reloads automatically when you change a source file.

## Scripts

| Command      | Description                          |
| ------------ | ------------------------------------ |
| `pnpm start` | Dev server at `http://localhost:4200` |
| `pnpm build` | Production build into `dist/`        |
| `pnpm watch` | Development build in watch mode      |
| `pnpm test`  | Unit tests with Karma                |
| `pnpm ng`    | Run any Angular CLI command          |

## License

This project is licensed under the [MIT License](LICENSE).
