import { createStaticZustandResource } from '../shared/lib/wrong-way/createStaticZustandResource';

export const catalogModel =
  createStaticZustandResource<
    import('./model/car/types/paginated-cars').PaginatedCars
  >();
export const pickerModel =
  createStaticZustandResource<
    import('./model/car/types/paginated-cars').PaginatedCars
  >();
export const taskModel =
  createStaticZustandResource<
    import('./model/preparation-task/types/preparation-task').PreparationTask[]
  >();
