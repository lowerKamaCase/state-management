import type { CreateCarInput } from '../../../entities/car/model/types';

export interface CreateCarResult {
  readonly createCar: (input: CreateCarInput) => Promise<unknown>;
  readonly isPending: boolean;
  readonly error: string | null;
}

export interface CreateCarContract {
  useCreateCar: () => CreateCarResult;
}
