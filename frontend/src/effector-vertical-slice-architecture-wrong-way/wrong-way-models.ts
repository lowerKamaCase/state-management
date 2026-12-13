import { createStaticEffectorResource } from '../shared/lib/wrong-way/createStaticEffectorResource';
import type { PreparationTask } from './common/preparation-task/types/preparation-task';
import type { PaginatedCars } from './slices/list-cars/model/types/paginated-cars';

export const catalogModel = createStaticEffectorResource<PaginatedCars>();
export const pickerModel = createStaticEffectorResource<PaginatedCars>();
export const taskModel = createStaticEffectorResource<PreparationTask[]>();
