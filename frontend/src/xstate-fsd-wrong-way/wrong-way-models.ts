import { createStaticXstateResource } from '../shared/lib/wrong-way/createStaticXstateResource';
import { type PaginatedCars } from './entities/car';
import { type PreparationTask } from './entities/preparation-task';

export const catalogModel = createStaticXstateResource<PaginatedCars>();
export const pickerModel = createStaticXstateResource<PaginatedCars>();
export const taskModel = createStaticXstateResource<PreparationTask[]>();
