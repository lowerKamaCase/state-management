import { makeAutoObservable } from 'mobx';
import { DEFAULT_PAGE } from '../../../../shared/entities/car/model/types';
import type { PaginateCarsContract } from '../../../../shared/features/paginate-cars/model/contract';

class PaginateCarsStore {
  private _page = DEFAULT_PAGE.page;
  private _pageSize = DEFAULT_PAGE.pageSize;

  get page() {
    return this._page;
  }

  get pageSize() {
    return this._pageSize;
  }

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  setPage(page: number) {
    this._page = page;
  }

  setPageSize(pageSize: number) {
    this._pageSize = pageSize;
  }
}

const paginateCarsStore = new PaginateCarsStore();

export function usePaginateCars() {
  return {
    page: paginateCarsStore.page,
    pageSize: paginateCarsStore.pageSize,
    // oxlint-disable-next-line typescript/unbound-method -- autoBind: true (see constructor)
    setPage: paginateCarsStore.setPage,
    // oxlint-disable-next-line typescript/unbound-method -- autoBind: true (see constructor)
    setPageSize: paginateCarsStore.setPageSize,
  };
}

const _typecheck: PaginateCarsContract = { usePaginateCars };
void _typecheck;
