import { createStaticZustandResource } from '../shared/lib/wrong-way/createStaticZustandResource';
import { type PaginatedCars } from './entities/car';
import { type PreparationTask } from './entities/preparation-task';

export const catalogModel = createStaticZustandResource<PaginatedCars>();
export const pickerModel = createStaticZustandResource<PaginatedCars>();
export const taskModel = createStaticZustandResource<PreparationTask[]>();
