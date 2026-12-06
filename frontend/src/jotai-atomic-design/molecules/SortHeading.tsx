import { Button } from '../atoms/Button';
import type { CarSortField } from '../model/car/types/car-sort-field';
import type { SortOrder } from '../model/car/types/sort-order';

interface SortHeadingProps {
  label: string;
  field: CarSortField;
  sortBy: CarSortField;
  order: SortOrder;
  onSortChange: (field: CarSortField) => void;
}

export function SortHeading({
  label,
  field,
  sortBy,
  order,
  onSortChange,
}: SortHeadingProps) {
  return (
    <th
      aria-sort={
        field === sortBy
          ? order === 'asc'
            ? 'ascending'
            : 'descending'
          : undefined
      }
    >
      <Button
        type="button"
        className="ad-sort-button"
        variant="icon"
        onClick={() => {
          onSortChange(field);
        }}
      >
        {label}
        {field === sortBy ? (order === 'asc' ? ' в†‘' : ' в†“') : ''}
      </Button>
    </th>
  );
}
