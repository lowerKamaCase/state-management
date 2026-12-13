import { createStaticEffectorResource } from '../shared/lib/wrong-way/createStaticEffectorResource';
import type { PaginatedCars } from './entities/car/model/types/paginated-cars';
import type { PreparationTask } from './entities/preparation-task/model/types/preparation-task';

export const catalogModel = createStaticEffectorResource<PaginatedCars>();
export const pickerModel = createStaticEffectorResource<PaginatedCars>();
export const taskModel = createStaticEffectorResource<PreparationTask[]>();
