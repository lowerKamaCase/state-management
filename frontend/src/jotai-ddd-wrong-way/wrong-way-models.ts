import { createStaticJotaiResource } from '../shared/lib/wrong-way/createStaticJotaiResource';
import type { PaginatedCars } from './catalog/model/types/paginated-cars';
import type { PreparationTask } from './preparation-task/domain/types/preparation-task';

export const catalogModel = createStaticJotaiResource<PaginatedCars>();
export const pickerModel = createStaticJotaiResource<PaginatedCars>();
export const taskModel = createStaticJotaiResource<PreparationTask[]>();
