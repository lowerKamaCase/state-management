export interface DeleteCarResult {
  readonly deleteCar: (id: string) => Promise<void>;
  readonly isPending: boolean;
  readonly error: string | null;
}

export interface DeleteCarContract {
  useDeleteCar: () => DeleteCarResult;
}
