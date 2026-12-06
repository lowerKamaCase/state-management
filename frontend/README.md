# Frontend

React, TypeScript, and Vite frontend for the [State Management and Architecture Comparison](../README.md). The left menu groups the examples into **Static**, **Dynamic**, and **Architecture Approaches**. The root README lists the managers, route names, backend API, and local setup.

The original static and dynamic examples compare state manager models behind a shared car table. The architecture examples add preparation tasks, a create-from-existing-car workflow, and an HTTP/IndexedDB data source switch. Each `src/<manager>-<approach>/` folder has its own README and does not import another architecture example. Shared infrastructure is in `src/shared/`; the browser database is in `src/data-sources/indexed-db/`.

```bash
npm install
npm run dev
```

Open http://localhost:5173. For HTTP mode, run the backend on `http://localhost:3000/api`; otherwise choose **IndexedDB** on an architecture page. The IndexedDB data is created in the browser on first use and persists there. Set `VITE_API_BASE_URL` in `.env.local` if the backend is elsewhere.

```bash
npm run build
npm run lint
npm run test:hexagonal
```
