# Zustand + Hexagonal Architecture

This example has the same car catalog, forms, and preparation tasks as the React Query architecture examples. The global HTTP/IndexedDB switch selects the driven adapters. All domain, application, adapter, and UI code for this example is inside this folder.

```text
React UI + scoped Zustand stores (driving adapter)
                 |
ForBrowsingCars / ForEditingCars / ForPreparingCars
                 |
      application + pure domain policy
                 |
CarCatalogReader / CarRepository / PreparationTaskRepository
                 |
       HTTP or IndexedDB (driven adapters)
```

The application owns the driving and driven port interfaces in `hexagon/application/ports.ts`. Domain and application do not import Zustand, HTTP, or IndexedDB. `index.tsx` chooses the source and injects its adapters. The Zustand hooks in `adapters/driving/zustand/model/` call only the driving ports.

Each resource or action hook owns a Zustand store for the lifetime of its mounted component. The low-level lifecycle implementation is shared infrastructure; car and task behavior stays local to this example. The resource key includes the selected data source and the list parameters, and a newer request cannot be overwritten by an older response. Successful actions trigger refresh callbacks through the composing UI. No model imports another feature's model.

`CarCatalogReader` handles the read model, including preparation counts. Car and task writes have separate repository ports. The domain owns the rules for creating a draft from an existing car and changing task status.
