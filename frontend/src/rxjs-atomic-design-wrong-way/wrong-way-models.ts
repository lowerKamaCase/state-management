import { createStaticRxjsResource } from '../shared/lib/wrong-way/createStaticRxjsResource';

export const catalogModel =
  createStaticRxjsResource<
    import('./model/car/types/paginated-cars').PaginatedCars
  >();
export const pickerModel =
  createStaticRxjsResource<
    import('./model/car/types/paginated-cars').PaginatedCars
  >();
export const taskModel =
  createStaticRxjsResource<
    import('./model/preparation-task/types/preparation-task').PreparationTask[]
  >();
