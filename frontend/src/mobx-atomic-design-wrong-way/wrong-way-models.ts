import { createStaticMobxResource } from '../shared/lib/wrong-way/createStaticMobxResource';

export const catalogModel =
  createStaticMobxResource<
    import('./model/car/types/paginated-cars').PaginatedCars
  >();
export const pickerModel =
  createStaticMobxResource<
    import('./model/car/types/paginated-cars').PaginatedCars
  >();
export const taskModel =
  createStaticMobxResource<
    import('./model/preparation-task/types/preparation-task').PreparationTask[]
  >();
