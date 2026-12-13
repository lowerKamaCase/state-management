import { createStaticRxjsResource } from '../shared/lib/wrong-way/createStaticRxjsResource';

export const catalogModel =
  createStaticRxjsResource<import('./hexagon/domain').PaginatedCars>();
export const pickerModel =
  createStaticRxjsResource<import('./hexagon/domain').PaginatedCars>();
export const taskModel =
  createStaticRxjsResource<import('./hexagon/domain').PreparationTask[]>();
