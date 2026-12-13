import { createStaticJotaiResource } from '../shared/lib/wrong-way/createStaticJotaiResource';
import type { PreparationTask } from './common/preparation-task/types/preparation-task';
import type { PaginatedCars } from './slices/list-cars/model/types/paginated-cars';

export const catalogModel = createStaticJotaiResource<PaginatedCars>();
export const pickerModel = createStaticJotaiResource<PaginatedCars>();
export const taskModel = createStaticJotaiResource<PreparationTask[]>();
