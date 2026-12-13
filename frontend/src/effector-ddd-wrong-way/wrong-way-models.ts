import { createStaticEffectorResource } from '../shared/lib/wrong-way/createStaticEffectorResource';
import type { PaginatedCars } from './catalog/model/types/paginated-cars';
import type { PreparationTask } from './preparation-task/domain/types/preparation-task';

export const catalogModel = createStaticEffectorResource<PaginatedCars>();
export const pickerModel = createStaticEffectorResource<PaginatedCars>();
export const taskModel = createStaticEffectorResource<PreparationTask[]>();
