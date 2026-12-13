import { createStaticEffectorResource } from '../shared/lib/wrong-way/createStaticEffectorResource';

export const catalogModel =
  createStaticEffectorResource<import('./hexagon/domain').PaginatedCars>();
export const pickerModel =
  createStaticEffectorResource<import('./hexagon/domain').PaginatedCars>();
export const taskModel =
  createStaticEffectorResource<import('./hexagon/domain').PreparationTask[]>();
