# React Query + Hexagonal Architecture

This tab has the same car catalog, forms, and preparation tasks as the other architecture tabs. It uses the shared HTTP/IndexedDB switch and the same IndexedDB data, while all of its application code stays in this folder.

```text
React UI + TanStack Query (driving adapter)
               |
       ForBrowsingCars / ForEditingCars / ForPreparingCars
               |
       application + pure domain policy (inside)
               |
 CarCatalogReader / CarRepository / PreparationTaskRepository
               |
      HTTP or IndexedDB (driven adapters)
```

The interfaces in `hexagon/application/ports.ts` are owned by the application. Neither the domain nor the application imports React, TanStack Query, HTTP, or IndexedDB. `index.tsx` selects the driven adapters and constructs the application. The React Query hooks call only the driving ports. The selected source is part of each query key, so cached HTTP and IndexedDB results stay separate.

`CarCatalogReader` handles the read model, which includes car fields and preparation counts. Car and task writes have their own repository ports. The domain owns the rules for creating a draft from an existing car and changing a task status; the application exposes those operations through driving ports.

Run `npm run test:hexagonal` in `frontend/` to exercise the application through its driving ports with in-memory fakes of the driven ports. This test remains independent of both real adapters.
