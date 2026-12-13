import { createStaticZustandResource } from '../shared/lib/wrong-way/createStaticZustandResource';
import type { PaginatedCars } from './catalog/model/types/paginated-cars';
import type { PreparationTask } from './preparation-task/domain/types/preparation-task';

export const catalogModel = createStaticZustandResource<PaginatedCars>();
export const pickerModel = createStaticZustandResource<PaginatedCars>();
export const taskModel = createStaticZustandResource<PreparationTask[]>();
