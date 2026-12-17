import { makeAutoObservable } from 'mobx';
import { DEFAULT_PAGE } from '../../shared/entities/car/model/types';

export class PaginateCarsStore {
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
