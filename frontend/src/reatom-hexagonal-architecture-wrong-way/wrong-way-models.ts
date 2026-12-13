import { createStaticReatomResource } from '../shared/lib/wrong-way/createStaticReatomResource';

export const catalogModel =
  createStaticReatomResource<import('./hexagon/domain').PaginatedCars>();
export const pickerModel =
  createStaticReatomResource<import('./hexagon/domain').PaginatedCars>();
export const taskModel =
  createStaticReatomResource<import('./hexagon/domain').PreparationTask[]>();
