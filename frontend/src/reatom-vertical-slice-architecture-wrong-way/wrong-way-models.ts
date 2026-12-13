import { createStaticReatomResource } from '../shared/lib/wrong-way/createStaticReatomResource';
import type { PreparationTask } from './common/preparation-task/types/preparation-task';
import type { PaginatedCars } from './slices/list-cars/model/types/paginated-cars';

export const catalogModel = createStaticReatomResource<PaginatedCars>();
export const pickerModel = createStaticReatomResource<PaginatedCars>();
export const taskModel = createStaticReatomResource<PreparationTask[]>();
