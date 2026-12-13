import { createStaticRxjsResource } from '../shared/lib/wrong-way/createStaticRxjsResource';
import type { PaginatedCars } from './catalog/model/types/paginated-cars';
import type { PreparationTask } from './preparation-task/domain/types/preparation-task';

export const catalogModel = createStaticRxjsResource<PaginatedCars>();
export const pickerModel = createStaticRxjsResource<PaginatedCars>();
export const taskModel = createStaticRxjsResource<PreparationTask[]>();
