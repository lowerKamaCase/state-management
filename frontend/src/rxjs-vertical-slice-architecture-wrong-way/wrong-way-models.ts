import { createStaticRxjsResource } from '../shared/lib/wrong-way/createStaticRxjsResource';
import type { PreparationTask } from './common/preparation-task/types/preparation-task';
import type { PaginatedCars } from './slices/list-cars/model/types/paginated-cars';

export const catalogModel = createStaticRxjsResource<PaginatedCars>();
export const pickerModel = createStaticRxjsResource<PaginatedCars>();
export const taskModel = createStaticRxjsResource<PreparationTask[]>();
