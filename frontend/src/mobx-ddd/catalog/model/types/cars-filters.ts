import type { BodyType } from '../../../car/domain/types/body-type';

export interface CarsFilters {
  readonly brand?: string;
  readonly bodyType?: BodyType;
  readonly color?: string;
  readonly minYear?: number;
  readonly maxYear?: number;
  readonly minPrice?: number;
  readonly maxPrice?: number;
  readonly search?: string;
}
