import type { Car } from '../../../../common/car-domain/types/car';

export interface CarListItem extends Car {
  preparation: { done: number; total: number };
}
