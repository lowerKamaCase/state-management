import { useLocation, useNavigate } from 'react-router-dom';

const TABS = [
  { value: 'empty', label: 'Empty' },
  { value: 'effector', label: 'Effector' },
  { value: 'zustand', label: 'Zustand' },
  { value: 'mobx', label: 'MobX' },
  { value: 'react-query', label: 'React Query' },
  { value: 'react-query-fsd', label: 'React Query (FSD)' },
  { value: 'react-query-atomic-design', label: 'React Query (Atomic Design)' },
  {
    value: 'react-query-clean-architecture',
    label: 'React Query (Clean Architecture)',
  },
  { value: 'react-query-ddd', label: 'React Query (DDD)' },
  {
    value: 'react-query-vertical-slice-architecture',
    label: 'React Query (Vertical Slice Architecture)',
  },
  { value: 'react-query-mvvm', label: 'React Query (MVVM)' },
  {
    value: 'react-query-hexogonal-architecture',
    label: 'React Query (Hexagonal Architecture)',
  },
  { value: 'rxjs', label: 'RxJS' },
  { value: 'reatom', label: 'Reatom' },
  { value: 'xstate', label: 'XState' },
  { value: 'jotai', label: 'Jotai' },
  { value: 'effector-dynamic-models', label: 'Effector (dynamic)' },
  { value: 'zustand-dynamic-models', label: 'Zustand (dynamic)' },
  { value: 'mobx-dynamic-models', label: 'MobX (dynamic)' },
  { value: 'rxjs-dynamic-models', label: 'RxJS (dynamic)' },
  { value: 'reatom-dynamic-models', label: 'Reatom (dynamic)' },
  { value: 'xstate-dynamic-models', label: 'XState (dynamic)' },
  { value: 'jotai-dynamic-models', label: 'Jotai (dynamic)' },
  { value: 'effector-page-model', label: 'Effector (page model)' },
  { value: 'mobx-page-model', label: 'MobX (page model)' },
];

export function TabNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const current = location.pathname.split('/')[1] || 'effector';

  return (
    <nav className="tabs" role="tablist">
      {TABS.map((tab) => {
        return (
          <button
            key={tab.value}
            role="tab"
            type="button"
            aria-selected={tab.value === current}
            className={tab.value === current ? 'tab active' : 'tab'}
            onClick={() => {
              void navigate(`/${tab.value}`);
            }}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
