import type { BodyType } from './body-type';

export interface Car {
  readonly id: string;
  readonly brand: string;
  readonly model: string;
  readonly year: number;
  readonly price: number;
  readonly mileage: number;
  readonly color: string;
  readonly bodyType: BodyType;
  readonly createdAt: string;
  readonly updatedAt: string;
}
