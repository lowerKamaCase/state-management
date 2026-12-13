import { createStaticJotaiResource } from '../shared/lib/wrong-way/createStaticJotaiResource';
import type { PaginatedCars } from './entities/car/model/types/paginated-cars';
import type { PreparationTask } from './entities/preparation-task/model/types/preparation-task';

export const catalogModel = createStaticJotaiResource<PaginatedCars>();
export const pickerModel = createStaticJotaiResource<PaginatedCars>();
export const taskModel = createStaticJotaiResource<PreparationTask[]>();
