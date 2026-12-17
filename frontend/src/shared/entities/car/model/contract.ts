import type { Car, CarsQueryParams, PaginatedMeta } from './types';

export interface CarsListResult {
  readonly cars: readonly Car[];
  readonly meta: PaginatedMeta | undefined;
  readonly isLoading: boolean;
  readonly isFetching: boolean;
  readonly error: string | null;
  readonly refetch: () => void;
}

export interface CarsListContract {
  useCarsList: (params: CarsQueryParams) => CarsListResult;
}
