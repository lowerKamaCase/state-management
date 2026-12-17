import type { Car } from '../../../car/domain/types/car';

export interface CarListItem extends Car {
  readonly preparation: { readonly done: number; readonly total: number };
}
