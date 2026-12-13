import { createStaticJotaiResource } from '../shared/lib/wrong-way/createStaticJotaiResource';

export const catalogModel =
  createStaticJotaiResource<
    import('./model/car/types/paginated-cars').PaginatedCars
  >();
export const pickerModel =
  createStaticJotaiResource<
    import('./model/car/types/paginated-cars').PaginatedCars
  >();
export const taskModel =
  createStaticJotaiResource<
    import('./model/preparation-task/types/preparation-task').PreparationTask[]
  >();
