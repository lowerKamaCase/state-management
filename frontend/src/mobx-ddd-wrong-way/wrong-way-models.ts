import { createStaticMobxResource } from '../shared/lib/wrong-way/createStaticMobxResource';
import type { PaginatedCars } from './catalog/model/types/paginated-cars';
import type { PreparationTask } from './preparation-task/domain/types/preparation-task';

export const catalogModel = createStaticMobxResource<PaginatedCars>();
export const pickerModel = createStaticMobxResource<PaginatedCars>();
export const taskModel = createStaticMobxResource<PreparationTask[]>();
