import type { BodyType } from '../../../../common/car-domain/types/body-type';

export interface CarsFilters {
  brand?: string;
  bodyType?: BodyType;
  color?: string;
  minYear?: number;
  maxYear?: number;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}
