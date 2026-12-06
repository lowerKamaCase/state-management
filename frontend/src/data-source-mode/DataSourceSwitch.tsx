import { useLocation } from 'react-router-dom';
import { useDataSourceMode, type DataSourceMode } from './DataSourceMode';
import './data-source-switch.css';

const routes = new Set([
  '/react-query-fsd',
  '/react-query-atomic-design',
  '/react-query-clean-architecture',
  '/react-query-ddd',
  '/react-query-mvvm',
  '/react-query-vertical-slice-architecture',
  '/react-query-hexogonal-architecture',
  '/zustand-fsd',
  '/zustand-atomic-design',
  '/zustand-clean-architecture',
  '/zustand-ddd',
  '/zustand-vertical-slice-architecture',
  '/zustand-mvvm',
  '/zustand-hexogonal-architecture',
  '/effector-fsd',
  '/effector-atomic-design',
  '/effector-clean-architecture',
  '/effector-ddd',
  '/effector-vertical-slice-architecture',
  '/effector-mvvm',
  '/effector-hexogonal-architecture',
  '/mobx-fsd',
  '/mobx-atomic-design',
  '/mobx-clean-architecture',
  '/mobx-ddd',
  '/mobx-vertical-slice-architecture',
  '/mobx-mvvm',
  '/mobx-hexogonal-architecture',
  '/jotai-fsd',
  '/jotai-atomic-design',
  '/jotai-clean-architecture',
  '/jotai-ddd',
  '/jotai-vertical-slice-architecture',
  '/jotai-mvvm',
  '/jotai-hexogonal-architecture',
  '/rxjs-fsd',
  '/rxjs-atomic-design',
  '/rxjs-clean-architecture',
  '/rxjs-ddd',
  '/rxjs-vertical-slice-architecture',
  '/rxjs-mvvm',
  '/rxjs-hexogonal-architecture',
  '/reatom-fsd',
  '/reatom-atomic-design',
  '/reatom-clean-architecture',
  '/reatom-ddd',
  '/reatom-vertical-slice-architecture',
  '/reatom-mvvm',
  '/reatom-hexogonal-architecture',
  '/xstate-fsd',
  '/xstate-atomic-design',
  '/xstate-clean-architecture',
  '/xstate-ddd',
  '/xstate-vertical-slice-architecture',
  '/xstate-mvvm',
  '/xstate-hexogonal-architecture',
]);

export function DataSourceSwitch() {
  const { pathname } = useLocation();
  const { mode, setMode } = useDataSourceMode();

  if (!routes.has(pathname)) {
    return null;
  }

  return (
    <div className="data-source-switch" role="group" aria-label="Data source">
      <span>Data source:</span>
      {(['http', 'indexeddb'] as const).map((source: DataSourceMode) => {
        return (
          <button
            key={source}
            type="button"
            className={
              source === mode
                ? 'data-source-option active'
                : 'data-source-option'
            }
            aria-pressed={source === mode}
            onClick={() => {
              setMode(source);
            }}
          >
            {source === 'http' ? 'HTTP' : 'IndexedDB'}
          </button>
        );
      })}
    </div>
  );
}
