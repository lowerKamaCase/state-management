# State Management and Architecture Comparison

This React project compares two independent choices: **how state is managed** and **how code is organized**. The same car catalog is implemented with eight state management options and seven architecture approaches. The experiment focuses on dependency direction and model lifetimes, rather than treating a library or folder name as an architecture by itself.

The original state manager experiment is described in the article [Почему архитектура важнее выбора стейт-менеджера в React](https://habr.com/ru/articles/1089216/) (Russian). The architecture examples extend that experiment.

- Frontend deployment configured in [`render.yaml`](render.yaml): https://tables-frontend.onrender.com/
- Backend Swagger: https://tables-backend-zpsi.onrender.com/api/docs

## Explore the frontend

The left menu has three groups. Routes keep their original names, so a page can also be opened directly by URL.

| Group                   | Routes                                                                      | What they show                                                                                                           |
| ----------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Static                  | `/effector`, `/zustand`, `/mobx`, `/rxjs`, `/reatom`, `/xstate`, `/jotai`   | Models created at module scope. `/empty` is a blank page for navigation and memory checks.                               |
| Dynamic                 | `/react-query` and `/<manager>-dynamic-models` for the other seven managers | Component-scoped models in the seven manager variants; React Query uses local page state and a query-keyed server cache. |
| Architecture Approaches | `/<manager>-<approach>`                                                     | The expanded catalog organized in seven different ways for each of the eight managers.                                   |

The static group also includes `/effector-page-model` and `/mobx-page-model`. Each composes separate filter, sort, pagination, and list models behind one page model.

Architecture routes combine any manager below with any approach suffix:

| State management     | Route prefix  |
| -------------------- | ------------- |
| TanStack React Query | `react-query` |
| Zustand              | `zustand`     |
| Effector             | `effector`    |
| MobX                 | `mobx`        |
| Jotai                | `jotai`       |
| RxJS                 | `rxjs`        |
| Reatom               | `reatom`      |
| XState               | `xstate`      |

| Approach                    | Route suffix                  | Example                              |
| --------------------------- | ----------------------------- | ------------------------------------ |
| Feature-Sliced Design       | `fsd`                         | `/react-query-fsd`                   |
| Atomic Design               | `atomic-design`               | `/zustand-atomic-design`             |
| Clean Architecture          | `clean-architecture`          | `/effector-clean-architecture`       |
| DDD                         | `ddd`                         | `/mobx-ddd`                          |
| Vertical Slice Architecture | `vertical-slice-architecture` | `/jotai-vertical-slice-architecture` |
| MVVM                        | `mvvm`                        | `/rxjs-mvvm`                         |
| Hexagonal Architecture      | `hexogonal-architecture`      | `/xstate-hexogonal-architecture`     |

The `hexogonal-architecture` spelling is retained in folder names and URLs for compatibility; the menu displays “Hexagonal Architecture”. Each architecture folder has its own README explaining its dependency direction.

Architecture examples provide car filters, sorting, pagination, creation, editing and deletion. They also show preparation progress and a modal for adding and completing preparation tasks. When creating a car, an existing car can be selected as the starting values; the new car remains a separate record.

The **Data source** switch on architecture routes selects the HTTP API or browser IndexedDB for the whole catalog, including car and task writes. IndexedDB starts with 16 cars and some tasks on first use, then keeps changes in that browser. It is shared by the architecture examples; HTTP uses the backend database. The selected mode is held in React context and resets to HTTP on a page reload.

## Architecture rules used in the examples

1. Keep models focused on a specific responsibility instead of collecting unrelated state in one store.
2. Connect independent features through component contracts, such as `onSuccess`, rather than importing one feature's model into another.
3. Give local models the lifetime of their owning component when a global singleton is unnecessary.

The architecture folders are self-contained examples: one approach does not import another. Shared infrastructure lives under [`frontend/src/shared`](frontend/src/shared), including low-level state manager helpers. The browser data source lives under [`frontend/src/data-sources`](frontend/src/data-sources). In architecture examples, list parameters and other model or view-model state use the selected manager; local form and modal presentation state may use React. The React Query variants use React state for local model state and TanStack Query for server data.

These rules and the chosen folder approach are separate dimensions. The page or another composition boundary supplies dependencies and refresh callbacks; feature models do not reach into other feature models. The source switch makes the dependency substitution visible without changing the catalog UI.

## Backend API

The backend is NestJS, Prisma, and PostgreSQL. Cars have UUIDs; preparation tasks have their own UUIDs and belong to a car. Deleting a car also deletes its tasks.

```text
GET    /api/cars                                  list cars
GET    /api/cars/:id                              get one car
POST   /api/cars                                  create a car
PATCH  /api/cars/:id                              update a car
DELETE /api/cars/:id                              delete a car
GET    /api/cars/:carId/preparation-tasks         list tasks
POST   /api/cars/:carId/preparation-tasks         add a task
PATCH  /api/cars/:carId/preparation-tasks/:taskId change task status
```

`GET /api/cars` accepts `page`, `pageSize`, `sortBy`, `order`, `brand`, `bodyType`, `color`, `minYear`, `maxYear`, `minPrice`, `maxPrice`, and `search`. It returns `{ data, meta }`; `meta` contains `page`, `pageSize`, `total`, and `totalPages`. Each listed car includes `preparation: { done, total }`. Task status is `OPEN` or `DONE`. Swagger documents request and response DTOs at `/api/docs`.

## Run locally

Install Node.js and the dependencies in `backend/` and `frontend/`. Configure `backend/.env` from `backend/.env.example` with PostgreSQL `DATABASE_URL` and `DIRECT_URL`; for a local database, both can point to the same instance. The launcher can start the existing Docker container named `tables-backend-pg` on `localhost:55432`, but it does not create that container. You can also use another PostgreSQL server.

```powershell
cd backend
Copy-Item .env.example .env
# Set DATABASE_URL and DIRECT_URL in .env to working PostgreSQL URLs.
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
cd ../frontend
npm install
cd ..
.\dev.cmd
```

Set the database URLs before running the Prisma commands. `npm run prisma:seed` is optional if the database already has data. On Windows, `dev.cmd` can find Node installed through nvm for Windows. In Bash, use `npm run dev` from the repository root. The launcher starts Docker Desktop when needed, starts the existing local database container, then runs the backend and frontend. Press Ctrl+C to stop the two development servers.

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api
- Swagger: http://localhost:3000/api/docs

The frontend defaults to `http://localhost:3000/api`; set `VITE_API_BASE_URL` in `frontend/.env.local` to override it. Use `localhost:5173` in the browser when the backend's `CORS_ORIGINS` allows that origin. To run only the frontend with IndexedDB, start `npm run dev` inside `frontend/` and select **IndexedDB** on an architecture route.

Run checks from `frontend/` with `npm run build`, `npm run lint`, and `npm run test:hexagonal`.
