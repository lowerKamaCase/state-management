import type { UpdateCarInput } from '../../../entities/car/model/types';

export interface UpdateCarResult {
  readonly updateCar: (payload: {
    readonly id: string;
    readonly input: UpdateCarInput;
  }) => Promise<unknown>;
  readonly isPending: boolean;
  readonly error: string | null;
}

export interface UpdateCarContract {
  useUpdateCar: () => UpdateCarResult;
}
