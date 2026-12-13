import { createStaticXstateResource } from '../shared/lib/wrong-way/createStaticXstateResource';
import type { PaginatedCars } from './catalog/model/types/paginated-cars';
import type { PreparationTask } from './preparation-task/domain/types/preparation-task';

export const catalogModel = createStaticXstateResource<PaginatedCars>();
export const pickerModel = createStaticXstateResource<PaginatedCars>();
export const taskModel = createStaticXstateResource<PreparationTask[]>();
