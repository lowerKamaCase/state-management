import { createStaticXstateResource } from '../shared/lib/wrong-way/createStaticXstateResource';

export const catalogModel =
  createStaticXstateResource<
    import('./model/car/types/paginated-cars').PaginatedCars
  >();
export const pickerModel =
  createStaticXstateResource<
    import('./model/car/types/paginated-cars').PaginatedCars
  >();
export const taskModel =
  createStaticXstateResource<
    import('./model/preparation-task/types/preparation-task').PreparationTask[]
  >();
