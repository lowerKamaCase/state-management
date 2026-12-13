import { createStaticReatomResource } from '../shared/lib/wrong-way/createStaticReatomResource';
import type { PaginatedCars } from './catalog/model/types/paginated-cars';
import type { PreparationTask } from './preparation-task/domain/types/preparation-task';

export const catalogModel = createStaticReatomResource<PaginatedCars>();
export const pickerModel = createStaticReatomResource<PaginatedCars>();
export const taskModel = createStaticReatomResource<PreparationTask[]>();
