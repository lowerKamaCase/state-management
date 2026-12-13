import { createStaticMobxResource } from '../shared/lib/wrong-way/createStaticMobxResource';
import type { PreparationTask } from './common/preparation-task/types/preparation-task';
import type { PaginatedCars } from './slices/list-cars/model/types/paginated-cars';

export const catalogModel = createStaticMobxResource<PaginatedCars>();
export const pickerModel = createStaticMobxResource<PaginatedCars>();
export const taskModel = createStaticMobxResource<PreparationTask[]>();
