import type { Car } from '../../../car/domain/types/car';

export interface CarListItem extends Car {
  preparation: { done: number; total: number };
}
