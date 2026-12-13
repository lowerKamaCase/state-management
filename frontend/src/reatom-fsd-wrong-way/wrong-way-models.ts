import { createStaticReatomResource } from '../shared/lib/wrong-way/createStaticReatomResource';
import type { PaginatedCars } from './entities/car/model/types/paginated-cars';
import type { PreparationTask } from './entities/preparation-task/model/types/preparation-task';

export const catalogModel = createStaticReatomResource<PaginatedCars>();
export const pickerModel = createStaticReatomResource<PaginatedCars>();
export const taskModel = createStaticReatomResource<PreparationTask[]>();
