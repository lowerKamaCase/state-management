import { useId } from 'react';
import { BODY_TYPES } from '../../../common/car-domain';
import type { CarsFilters as CarsFiltersType } from '../model/types/cars-filters';

interface TextFilterControl {
  value: string;
  change: (value: string) => void;
}

export interface CarsFiltersControls {
  filters: CarsFiltersType;
  brand: TextFilterControl;
  color: TextFilterControl;
  search: TextFilterControl;
  change: (patch: Partial<CarsFiltersType>) => void;
  reset: () => void;
}

interface CarsFiltersProps {
  controls: CarsFiltersControls;
}

export function CarsFilters({ controls }: CarsFiltersProps) {
  const { filters, brand, color, search } = controls;
  const uid = useId();
  const fieldId = (name: string) => {
    return `${uid}-${name}`;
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
            controls.change({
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
            controls.change({ minYear: v === '' ? undefined : Number(v) });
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
            controls.change({ maxYear: v === '' ? undefined : Number(v) });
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
            controls.change({ minPrice: v === '' ? undefined : Number(v) });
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
            controls.change({ maxPrice: v === '' ? undefined : Number(v) });
          }}
        />
      </div>
      <button
        type="button"
        className="btn btn-default"
        onClick={controls.reset}
      >
        Reset
      </button>
    </div>
  );
}
