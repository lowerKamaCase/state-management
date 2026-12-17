import { createEvent, createStore } from 'effector';
import { useUnit } from 'effector-react';
import { useState } from 'react';
import { DEFAULT_PAGE } from '../../../../shared/entities/car/model/types';
import type { PaginateCarsContract } from '../../../../shared/features/paginate-cars/model/contract';

function createPaginateCarsModel() {
  const pageChanged = createEvent<number>();
  const pageSizeChanged = createEvent<number>();

  const $page = createStore(DEFAULT_PAGE)
    .on(pageChanged, (s, page) => {
      return { ...s, page };
    })
    .on(pageSizeChanged, (s, pageSize) => {
      return { ...s, pageSize };
    });

  return {
    $page: $page.map((value) => {
      return value;
    }),
    pageChanged,
    pageSizeChanged,
  };
}

export function usePaginateCars() {
  const [model] = useState(createPaginateCarsModel);
  const [page, setPage, setPageSize] = useUnit([
    model.$page,
    model.pageChanged,
    model.pageSizeChanged,
  ]);
  return { page: page.page, pageSize: page.pageSize, setPage, setPageSize };
}

const _typecheck: PaginateCarsContract = { usePaginateCars };
void _typecheck;
