import { createStaticMobxResource } from '../shared/lib/wrong-way/createStaticMobxResource';

export const catalogModel =
  createStaticMobxResource<import('./hexagon/domain').PaginatedCars>();
export const pickerModel =
  createStaticMobxResource<import('./hexagon/domain').PaginatedCars>();
export const taskModel =
  createStaticMobxResource<import('./hexagon/domain').PreparationTask[]>();
