import { createStaticZustandResource } from '../shared/lib/wrong-way/createStaticZustandResource';
import type { PreparationTask } from './common/preparation-task/types/preparation-task';
import type { PaginatedCars } from './slices/list-cars/model/types/paginated-cars';

export const catalogModel = createStaticZustandResource<PaginatedCars>();
export const pickerModel = createStaticZustandResource<PaginatedCars>();
export const taskModel = createStaticZustandResource<PreparationTask[]>();
