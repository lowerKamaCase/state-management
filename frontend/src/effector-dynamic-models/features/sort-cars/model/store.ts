import { createEvent, createStore } from 'effector';
import { useUnit } from 'effector-react';
import { useState } from 'react';
import {
  DEFAULT_SORT,
  type CarSortField,
  type SortOrder,
} from '../../../../shared/entities/car/model/types';
import type { SortCarsContract } from '../../../../shared/features/sort-cars/model/contract';

function createSortCarsModel() {
  const sortChanged = createEvent<{ sortBy: CarSortField; order: SortOrder }>();

  const $sort = createStore(DEFAULT_SORT).on(sortChanged, (_, sort) => {
    return sort;
  });

  return {
    $sort: $sort.map((value) => {
      return value;
    }),
    sortChanged,
  };
}

export function useSortCars() {
  const [model] = useState(createSortCarsModel);
  const [sort, setSortRaw] = useUnit([model.$sort, model.sortChanged]);
  return {
    sortBy: sort.sortBy,
    order: sort.order,
    setSort: (sortBy: CarSortField, order: SortOrder) => {
      setSortRaw({ sortBy, order });
    },
  };
}

const _typecheck: SortCarsContract = { useSortCars };
void _typecheck;
