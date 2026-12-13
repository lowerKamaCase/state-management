import { createStaticXstateResource } from '../shared/lib/wrong-way/createStaticXstateResource';

export const catalogModel =
  createStaticXstateResource<import('./hexagon/domain').PaginatedCars>();
export const pickerModel =
  createStaticXstateResource<import('./hexagon/domain').PaginatedCars>();
export const taskModel =
  createStaticXstateResource<import('./hexagon/domain').PreparationTask[]>();
