import { createStaticRxjsResource } from '../shared/lib/wrong-way/createStaticRxjsResource';
import type { PaginatedCars } from './entities/car/model/types/paginated-cars';
import type { PreparationTask } from './entities/preparation-task/model/types/preparation-task';

export const catalogModel = createStaticRxjsResource<PaginatedCars>();
export const pickerModel = createStaticRxjsResource<PaginatedCars>();
export const taskModel = createStaticRxjsResource<PreparationTask[]>();
