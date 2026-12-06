import { useId } from 'react';
import { Button } from '../atoms/Button';
import { Input } from '../atoms/Input';
import { Select } from '../atoms/Select';
import { BODY_TYPES } from '../model/car/constants/body-types';
import type { BodyType } from '../model/car/types/body-type';
import type { CarsFilters as CarsFiltersType } from '../model/car/types/cars-filters';
import { useDebouncedFilter } from '../model/useDebouncedFilter';
import { Field } from '../molecules/Field';

interface CarsFiltersProps {
  filters: CarsFiltersType;
  onChange: (patch: Partial<CarsFiltersType>) => void;
  onReset: () => void;
}

export function CarsFilters({ filters, onChange, onReset }: CarsFiltersProps) {
  const uid = useId();
  const fieldId = (name: string) => {
    return `${uid}-${name}`;
  };

  const brand = useDebouncedFilter(filters.brand ?? '', 300, (value) => {
    onChange({ brand: value || undefined });
  });
  const color = useDebouncedFilter(filters.color ?? '', 300, (value) => {
    onChange({ color: value || undefined });
  });
  const search = useDebouncedFilter(filters.search ?? '', 300, (value) => {
    onChange({ search: value || undefined });
  });

  const changeNumber = (
    field: 'minYear' | 'maxYear' | 'minPrice' | 'maxPrice',
    value: string,
  ) => {
    onChange({ [field]: value === '' ? undefined : Number(value) });
  };

  const handleReset = () => {
    brand.reset();
    color.reset();
    search.reset();
    onReset();
  };

  return (
    <div className="ad-filters">
      <Field label="Brand" htmlFor={fieldId('brand')} className="ad-field-md">
        <Input
          id={fieldId('brand')}
          value={brand.value}
          onChange={(event) => {
            brand.change(event.currentTarget.value);
          }}
        />
      </Field>
      <Field label="Color" htmlFor={fieldId('color')} className="ad-field-md">
        <Input
          id={fieldId('color')}
          value={color.value}
          onChange={(event) => {
            color.change(event.currentTarget.value);
          }}
        />
      </Field>
      <Field label="Search" htmlFor={fieldId('search')} className="ad-field-md">
        <Input
          id={fieldId('search')}
          value={search.value}
          placeholder="brand or model"
          onChange={(event) => {
            search.change(event.currentTarget.value);
          }}
        />
      </Field>
      <Field
        label="Body type"
        htmlFor={fieldId('bodyType')}
        className="ad-field-md"
      >
        <Select
          id={fieldId('bodyType')}
          value={filters.bodyType ?? ''}
          onChange={(event) => {
            onChange({
              bodyType: (event.currentTarget.value as BodyType) || undefined,
            });
          }}
        >
          <option value="">All</option>
          {BODY_TYPES.map((type) => {
            return (
              <option key={type} value={type}>
                {type}
              </option>
            );
          })}
        </Select>
      </Field>
      <Field
        label="Min year"
        htmlFor={fieldId('minYear')}
        className="ad-field-sm"
      >
        <Input
          id={fieldId('minYear')}
          type="number"
          value={filters.minYear ?? ''}
          onChange={(event) => {
            changeNumber('minYear', event.currentTarget.value);
          }}
        />
      </Field>
      <Field
        label="Max year"
        htmlFor={fieldId('maxYear')}
        className="ad-field-sm"
      >
        <Input
          id={fieldId('maxYear')}
          type="number"
          value={filters.maxYear ?? ''}
          onChange={(event) => {
            changeNumber('maxYear', event.currentTarget.value);
          }}
        />
      </Field>
      <Field
        label="Min price"
        htmlFor={fieldId('minPrice')}
        className="ad-field-sm"
      >
        <Input
          id={fieldId('minPrice')}
          type="number"
          value={filters.minPrice ?? ''}
          onChange={(event) => {
            changeNumber('minPrice', event.currentTarget.value);
          }}
        />
      </Field>
      <Field
        label="Max price"
        htmlFor={fieldId('maxPrice')}
        className="ad-field-sm"
      >
        <Input
          id={fieldId('maxPrice')}
          type="number"
          value={filters.maxPrice ?? ''}
          onChange={(event) => {
            changeNumber('maxPrice', event.currentTarget.value);
          }}
        />
      </Field>
      <Button type="button" variant="default" onClick={handleReset}>
        Reset
      </Button>
    </div>
  );
}
