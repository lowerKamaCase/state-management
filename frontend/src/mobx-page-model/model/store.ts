import { CarsPageStore } from './cars-page-store';

/**
 * CarsPageStore (and the four stores it composes) are exported — reusable,
 * testable on their own. The instance is not: it stays private to this
 * file, exactly like every other static model in this project only ever
 * exports a hook, never a live store.
 */
const pageStore = new CarsPageStore();

export function useCarsPageModel() {
  return {
    filters: pageStore.filters,
    // oxlint-disable-next-line typescript/unbound-method -- autoBind: true (see constructor)
    setFilters: pageStore.setFilters,
    // oxlint-disable-next-line typescript/unbound-method -- autoBind: true (see constructor)
    resetFilters: pageStore.resetFilters,
    sortBy: pageStore.sortBy,
    order: pageStore.order,
    // oxlint-disable-next-line typescript/unbound-method -- autoBind: true (see constructor)
    setSort: pageStore.setSort,
    page: pageStore.page,
    pageSize: pageStore.pageSize,
    // oxlint-disable-next-line typescript/unbound-method -- autoBind: true (see constructor)
    setPage: pageStore.setPage,
    // oxlint-disable-next-line typescript/unbound-method -- autoBind: true (see constructor)
    setPageSize: pageStore.setPageSize,
    cars: pageStore.cars,
    meta: pageStore.meta ?? undefined,
    isLoading: pageStore.isLoading,
    isFetching: pageStore.isLoading,
    error: pageStore.error,
    refetch: () => {
      void pageStore.refetch();
    },
  };
}
