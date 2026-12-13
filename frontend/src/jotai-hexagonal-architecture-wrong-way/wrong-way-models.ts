import { createStaticJotaiResource } from '../shared/lib/wrong-way/createStaticJotaiResource';

export const catalogModel =
  createStaticJotaiResource<import('./hexagon/domain').PaginatedCars>();
export const pickerModel =
  createStaticJotaiResource<import('./hexagon/domain').PaginatedCars>();
export const taskModel =
  createStaticJotaiResource<import('./hexagon/domain').PreparationTask[]>();
