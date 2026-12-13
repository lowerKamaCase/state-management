import { createStaticMobxResource } from '../shared/lib/wrong-way/createStaticMobxResource';
import type { PaginatedCars } from './entities/car/model/types/paginated-cars';
import type { PreparationTask } from './entities/preparation-task/model/types/preparation-task';

export const catalogModel = createStaticMobxResource<PaginatedCars>();
export const pickerModel = createStaticMobxResource<PaginatedCars>();
export const taskModel = createStaticMobxResource<PreparationTask[]>();
