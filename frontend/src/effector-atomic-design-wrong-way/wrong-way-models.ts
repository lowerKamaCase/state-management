import { createStaticEffectorResource } from '../shared/lib/wrong-way/createStaticEffectorResource';

export const catalogModel =
  createStaticEffectorResource<
    import('./model/car/types/paginated-cars').PaginatedCars
  >();
export const pickerModel =
  createStaticEffectorResource<
    import('./model/car/types/paginated-cars').PaginatedCars
  >();
export const taskModel =
  createStaticEffectorResource<
    import('./model/preparation-task/types/preparation-task').PreparationTask[]
  >();
