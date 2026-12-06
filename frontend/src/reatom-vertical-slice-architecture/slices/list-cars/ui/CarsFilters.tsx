import { useId } from 'react';
import { BODY_TYPES } from '../../../common/car-domain';
import { useDebouncedFilter } from '../../../common/lib/useDebouncedFilter';
import type { CarsFilters as CarsFiltersType } from '../model/types/cars-filters';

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

  const handleReset = () => {
    brand.reset();
    color.reset();
    search.reset();
    onReset();
  };

  return (
    <div className="group" style={{ marginBottom: 16 }}>
      <div className="field" style={{ width: 140 }}>
        <label htmlFor={fieldId('brand')}>Brand</label>
        <input
          id={fieldId('brand')}
          value={brand.value}
          onChange={(e) => {
            brand.change(e.currentTarget.value);
          }}
        />
      </div>
      <div className="field" style={{ width: 120 }}>
        <label htmlFor={fieldId('color')}>Color</label>
        <input
          id={fieldId('color')}
          value={color.value}
          onChange={(e) => {
            color.change(e.currentTarget.value);
          }}
        />
      </div>
      <div className="field" style={{ width: 160 }}>
        <label htmlFor={fieldId('search')}>Search</label>
        <input
          id={fieldId('search')}
          placeholder="brand or model"
          value={search.value}
          onChange={(e) => {
            search.change(e.currentTarget.value);
          }}
        />
      </div>
      <div className="field" style={{ width: 140 }}>
        <label htmlFor={fieldId('bodyType')}>Body type</label>
        <select
          id={fieldId('bodyType')}
          value={filters.bodyType ?? ''}
          onChange={(e) => {
            onChange({
              bodyType: BODY_TYPES.find((type) => {
                return type === e.currentTarget.value;
              }),
            });
          }}
        >
          <option value="">All</option>
          {BODY_TYPES.map((t) => {
            return (
              <option key={t} value={t}>
                {t}
              </option>
            );
          })}
        </select>
      </div>
      <div className="field" style={{ width: 100 }}>
        <label htmlFor={fieldId('minYear')}>Min year</label>
        <input
          id={fieldId('minYear')}
          type="number"
          value={filters.minYear ?? ''}
          onChange={(e) => {
            const v = e.currentTarget.value;
            onChange({ minYear: v === '' ? undefined : Number(v) });
          }}
        />
      </div>
      <div className="field" style={{ width: 100 }}>
        <label htmlFor={fieldId('maxYear')}>Max year</label>
        <input
          id={fieldId('maxYear')}
          type="number"
          value={filters.maxYear ?? ''}
          onChange={(e) => {
            const v = e.currentTarget.value;
            onChange({ maxYear: v === '' ? undefined : Number(v) });
          }}
        />
      </div>
      <div className="field" style={{ width: 110 }}>
        <label htmlFor={fieldId('minPrice')}>Min price</label>
        <input
          id={fieldId('minPrice')}
          type="number"
          value={filters.minPrice ?? ''}
          onChange={(e) => {
            const v = e.currentTarget.value;
            onChange({ minPrice: v === '' ? undefined : Number(v) });
          }}
        />
      </div>
      <div className="field" style={{ width: 110 }}>
        <label htmlFor={fieldId('maxPrice')}>Max price</label>
        <input
          id={fieldId('maxPrice')}
          type="number"
          value={filters.maxPrice ?? ''}
          onChange={(e) => {
            const v = e.currentTarget.value;
            onChange({ maxPrice: v === '' ? undefined : Number(v) });
          }}
        />
      </div>
      <button type="button" className="btn btn-default" onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}
