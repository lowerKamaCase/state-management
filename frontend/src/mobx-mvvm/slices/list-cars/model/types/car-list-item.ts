import type { Car } from '../../../../common/car-domain/types/car';

export interface CarListItem extends Car {
  readonly preparation: { readonly done: number; readonly total: number };
}
