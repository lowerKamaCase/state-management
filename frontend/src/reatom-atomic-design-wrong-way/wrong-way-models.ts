import { createStaticReatomResource } from '../shared/lib/wrong-way/createStaticReatomResource';

export const catalogModel =
  createStaticReatomResource<
    import('./model/car/types/paginated-cars').PaginatedCars
  >();
export const pickerModel =
  createStaticReatomResource<
    import('./model/car/types/paginated-cars').PaginatedCars
  >();
export const taskModel =
  createStaticReatomResource<
    import('./model/preparation-task/types/preparation-task').PreparationTask[]
  >();
