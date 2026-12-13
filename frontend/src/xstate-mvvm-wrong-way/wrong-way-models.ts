import { createStaticXstateResource } from '../shared/lib/wrong-way/createStaticXstateResource';
import type { PreparationTask } from './common/preparation-task/types/preparation-task';
import type { PaginatedCars } from './slices/list-cars/model/types/paginated-cars';

export const catalogModel = createStaticXstateResource<PaginatedCars>();
export const pickerModel = createStaticXstateResource<PaginatedCars>();
export const taskModel = createStaticXstateResource<PreparationTask[]>();
