import { createStaticRxjsResource } from '../shared/lib/wrong-way/createStaticRxjsResource';
import { type PaginatedCars } from './entities/car';
import { type PreparationTask } from './entities/preparation-task';

export const catalogModel = createStaticRxjsResource<PaginatedCars>();
export const pickerModel = createStaticRxjsResource<PaginatedCars>();
export const taskModel = createStaticRxjsResource<PreparationTask[]>();
