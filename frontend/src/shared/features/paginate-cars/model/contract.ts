export interface PaginateCarsResult {
  readonly page: number;
  readonly pageSize: number;
  readonly setPage: (page: number) => void;
  readonly setPageSize: (pageSize: number) => void;
}

export interface PaginateCarsContract {
  usePaginateCars: () => PaginateCarsResult;
}
