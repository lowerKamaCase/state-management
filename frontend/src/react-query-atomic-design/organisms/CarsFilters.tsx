import { useEffect, useId, useState } from 'react';
import { useDebouncedValue } from '../../shared/hooks/useDebouncedValue';
import { Button } from '../atoms/Button';
import { Input } from '../atoms/Input';
import { Select } from '../atoms/Select';
import { BODY_TYPES } from '../model/car/constants/body-types';
import type { BodyType } from '../model/car/types/body-type';
import type { CarsFilters as CarsFiltersType } from '../model/car/types/cars-filters';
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

  const [brand, setBrand] = useState(filters.brand ?? '');
  const [color, setColor] = useState(filters.color ?? '');
  const [search, setSearch] = useState(filters.search ?? '');

  const [debouncedBrand] = useDebouncedValue(brand, 300);
  const [debouncedColor] = useDebouncedValue(color, 300);
  const [debouncedSearch] = useDebouncedValue(search, 300);

  useEffect(() => {
    if (debouncedBrand !== (filters.brand ?? '')) {
      onChange({ brand: debouncedBrand || undefined });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedBrand]);

  useEffect(() => {
    if (debouncedColor !== (filters.color ?? '')) {
      onChange({ color: debouncedColor || undefined });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedColor]);

  useEffect(() => {
    if (debouncedSearch !== (filters.search ?? '')) {
      onChange({ search: debouncedSearch || undefined });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const changeNumber = (
    field: 'minYear' | 'maxYear' | 'minPrice' | 'maxPrice',
    value: string,
  ) => {
    onChange({ [field]: value === '' ? undefined : Number(value) });
  };

  const handleReset = () => {
    setBrand('');
    setColor('');
    setSearch('');
    onReset();
  };

  return (
    <div className="ad-filters">
      <Field label="Brand" htmlFor={fieldId('brand')} className="ad-field-md">
        <Input
          id={fieldId('brand')}
          value={brand}
          onChange={(event) => {
            setBrand(event.currentTarget.value);
          }}
        />
      </Field>
      <Field label="Color" htmlFor={fieldId('color')} className="ad-field-md">
        <Input
          id={fieldId('color')}
          value={color}
          onChange={(event) => {
            setColor(event.currentTarget.value);
          }}
        />
      </Field>
      <Field label="Search" htmlFor={fieldId('search')} className="ad-field-md">
        <Input
          id={fieldId('search')}
          value={search}
          placeholder="brand or model"
          onChange={(event) => {
            setSearch(event.currentTarget.value);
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
