import { createStaticZustandResource } from '../shared/lib/wrong-way/createStaticZustandResource';
import type { PaginatedCars, PreparationTask } from './hexagon/domain';

export const catalogModel = createStaticZustandResource<PaginatedCars>();
export const pickerModel = createStaticZustandResource<PaginatedCars>();
export const taskModel = createStaticZustandResource<PreparationTask[]>();
