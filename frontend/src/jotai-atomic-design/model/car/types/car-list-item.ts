import type { Car } from './car';

export interface CarListItem extends Car {
  readonly preparation: { readonly done: number; readonly total: number };
}
