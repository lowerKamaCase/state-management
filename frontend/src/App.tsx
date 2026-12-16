import { reatomContext, useCreateCtx } from '@reatom/npm-react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { lazy, Suspense, type ComponentType } from 'react';
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useParams,
} from 'react-router-dom';
import {
  DataSourceModeProvider,
  useDataSourceMode,
} from './data-source-mode/DataSourceMode';
import { DataSourceSwitch } from './data-source-mode/DataSourceSwitch';
import { CarsPage as EffectorAtomicDesignCarsPage } from './effector-atomic-design/pages/CarsPage';
import { CarsPage as EffectorCleanArchitectureCarsPage } from './effector-clean-architecture';
import { CarsPage as EffectorDddCarsPage } from './effector-ddd/page/CarsPage';
import { CarsPage as EffectorDynamicCarsPage } from './effector-dynamic-models/ui/CarsPage';
import { CarsPage as EffectorFsdCarsPage } from './effector-fsd/pages/cars';
import { CarsPage as EffectorHexagonalCarsPage } from './effector-hexagonal-architecture';
import { CarsPage as EffectorMvvmCarsPage } from './effector-mvvm/view/CarsPage';
import { CarsPage as EffectorPageModelCarsPage } from './effector-page-model/ui/CarsPage';
import { CarsPage as EffectorVerticalSliceCarsPage } from './effector-vertical-slice-architecture/page/CarsPage';
import { CarsPage as EffectorCarsPage } from './effector/ui/CarsPage';
import { EmptyPage } from './empty/EmptyPage';
import { CarsPage as JotaiAtomicDesignCarsPage } from './jotai-atomic-design/pages/CarsPage';
import { CarsPage as JotaiCleanArchitectureCarsPage } from './jotai-clean-architecture';
import { CarsPage as JotaiDddCarsPage } from './jotai-ddd/page/CarsPage';
import { CarsPage as JotaiDynamicCarsPage } from './jotai-dynamic-models/ui/CarsPage';
import { CarsPage as JotaiFsdCarsPage } from './jotai-fsd/pages/cars';
import { CarsPage as JotaiHexagonalCarsPage } from './jotai-hexagonal-architecture';
import { CarsPage as JotaiMvvmCarsPage } from './jotai-mvvm/view/CarsPage';
import { CarsPage as JotaiVerticalSliceCarsPage } from './jotai-vertical-slice-architecture/page/CarsPage';
import { CarsPage as JotaiCarsPage } from './jotai/ui/CarsPage';
import { CarsPage as MobxAtomicDesignCarsPage } from './mobx-atomic-design/pages/CarsPage';
import { CarsPage as MobxCleanArchitectureCarsPage } from './mobx-clean-architecture';
import { CarsPage as MobxDddCarsPage } from './mobx-ddd/page/CarsPage';
import { CarsPage as MobxDynamicCarsPage } from './mobx-dynamic-models/ui/CarsPage';
import { CarsPage as MobxFsdCarsPage } from './mobx-fsd/pages/cars';
import { CarsPage as MobxHexagonalCarsPage } from './mobx-hexagonal-architecture';
import { CarsPage as MobxMvvmCarsPage } from './mobx-mvvm/view/CarsPage';
import { CarsPage as MobxPageModelCarsPage } from './mobx-page-model/ui/CarsPage';
import { CarsPage as MobxVerticalSliceCarsPage } from './mobx-vertical-slice-architecture/page/CarsPage';
import { CarsPage as MobxCarsPage } from './mobx/ui/CarsPage';
import { CarsPage as ReactQueryAtomicDesignCarsPage } from './react-query-atomic-design/pages/CarsPage';
import { CarsPage as ReactQueryCleanArchitectureCarsPage } from './react-query-clean-architecture';
import { CarsPage as ReactQueryDddCarsPage } from './react-query-ddd/page/CarsPage';
import { CarsPage as ReactQueryFsdCarsPage } from './react-query-fsd/pages/cars';
import { CarsPage as ReactQueryHexagonalCarsPage } from './react-query-hexagonal-architecture';
import { CarsPage as ReactQueryMvvmCarsPage } from './react-query-mvvm/view/CarsPage';
import { CarsPage as ReactQueryVerticalSliceCarsPage } from './react-query-vertical-slice-architecture/page/CarsPage';
import { CarsPage as ReactQueryCarsPage } from './react-query/ui/CarsPage';
import { CarsPage as ReatomAtomicDesignCarsPage } from './reatom-atomic-design/pages/CarsPage';
import { CarsPage as ReatomCleanArchitectureCarsPage } from './reatom-clean-architecture';
import { CarsPage as ReatomDddCarsPage } from './reatom-ddd/page/CarsPage';
import { CarsPage as ReatomDynamicCarsPage } from './reatom-dynamic-models/ui/CarsPage';
import { CarsPage as ReatomFsdCarsPage } from './reatom-fsd/pages/cars';
import { CarsPage as ReatomHexagonalCarsPage } from './reatom-hexagonal-architecture';
import { CarsPage as ReatomMvvmCarsPage } from './reatom-mvvm/view/CarsPage';
import { CarsPage as ReatomVerticalSliceCarsPage } from './reatom-vertical-slice-architecture/page/CarsPage';
import { CarsPage as ReatomCarsPage } from './reatom/ui/CarsPage';
import { CarsPage as RxjsAtomicDesignCarsPage } from './rxjs-atomic-design/pages/CarsPage';
import { CarsPage as RxjsCleanArchitectureCarsPage } from './rxjs-clean-architecture';
import { CarsPage as RxjsDddCarsPage } from './rxjs-ddd/page/CarsPage';
import { CarsPage as RxjsDynamicCarsPage } from './rxjs-dynamic-models/ui/CarsPage';
import { CarsPage as RxjsFsdCarsPage } from './rxjs-fsd/pages/cars';
import { CarsPage as RxjsHexagonalCarsPage } from './rxjs-hexagonal-architecture';
import { CarsPage as RxjsMvvmCarsPage } from './rxjs-mvvm/view/CarsPage';
import { CarsPage as RxjsVerticalSliceCarsPage } from './rxjs-vertical-slice-architecture/page/CarsPage';
import { CarsPage as RxjsCarsPage } from './rxjs/ui/CarsPage';
import { SideNav } from './SideNav';
import { CarsPage as XstateAtomicDesignCarsPage } from './xstate-atomic-design/pages/CarsPage';
import { CarsPage as XstateCleanArchitectureCarsPage } from './xstate-clean-architecture';
import { CarsPage as XstateDddCarsPage } from './xstate-ddd/page/CarsPage';
import { CarsPage as XstateDynamicCarsPage } from './xstate-dynamic-models/ui/CarsPage';
import { CarsPage as XstateFsdCarsPage } from './xstate-fsd/pages/cars';
import { CarsPage as XstateHexagonalCarsPage } from './xstate-hexagonal-architecture';
import { CarsPage as XstateMvvmCarsPage } from './xstate-mvvm/view/CarsPage';
import { CarsPage as XstateVerticalSliceCarsPage } from './xstate-vertical-slice-architecture/page/CarsPage';
import { CarsPage as XstateCarsPage } from './xstate/ui/CarsPage';
import { CarsPage as ZustandAtomicDesignCarsPage } from './zustand-atomic-design/pages/CarsPage';
import { CarsPage as ZustandCleanArchitectureCarsPage } from './zustand-clean-architecture';
import { CarsPage as ZustandDddCarsPage } from './zustand-ddd/page/CarsPage';
import { CarsPage as ZustandDynamicCarsPage } from './zustand-dynamic-models/ui/CarsPage';
import { CarsPage as ZustandFsdCarsPage } from './zustand-fsd/pages/cars';
import { CarsPage as ZustandHexagonalCarsPage } from './zustand-hexagonal-architecture';
import { CarsPage as ZustandMvvmCarsPage } from './zustand-mvvm/view/CarsPage';
import { CarsPage as ZustandVerticalSliceCarsPage } from './zustand-vertical-slice-architecture/page/CarsPage';
import { CarsPage as ZustandCarsPage } from './zustand/ui/CarsPage';

const queryClient = new QueryClient();
const wrongWayPages: Record<string, ComponentType> = Object.fromEntries(
  Object.entries(
    import.meta.glob<{ default: ComponentType }>('./*-wrong-way/entry.ts'),
  ).map(([path, load]) => {
    const variant = path
      .replace(/^\.\//, '')
      .replace(/-wrong-way\/entry\.ts$/, '');
    return [variant, lazy(load)];
  }),
);

function DataSourcePage({ component: Page }: { component: ComponentType }) {
  const { mode } = useDataSourceMode();
  return <Page key={mode} />;
}

function WrongWayRoute() {
  const { variant } = useParams();
  const { mode } = useDataSourceMode();
  const Page = wrongWayPages[variant ?? ''];

  if (!Page) {
    return <Navigate to="/effector" replace />;
  }

  return (
    <>
      <p className="wrong-way-note">
        This page works correctly, but intentionally violates dependency
        inversion: action models directly depend on the catalog model or its
        cache key. That coupling makes them harder to reuse.{' '}
        <Link to={`/${variant}`}>Compare with the independent version</Link>.
      </p>
      <Suspense fallback={<p>Loading example...</p>}>
        <Page key={mode} />
      </Suspense>
    </>
  );
}

export default function App() {
  // reatom needs some ctx to read/write atoms — one ctx here, shared by both
  // the static and dynamic reatom tabs, is enough: it's just the runtime,
  // isolation between the two tabs comes from creating separate atoms
  // (static: module scope, dynamic: a factory called via lazy useState), not from
  // separate contexts.
  const reatomCtx = useCreateCtx();

  return (
    <reatomContext.Provider value={reatomCtx}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <DataSourceModeProvider>
            <div className="app-layout">
              <SideNav />
              <main className="app-content">
                <DataSourceSwitch />
                <Routes>
                  <Route
                    path="/"
                    element={<Navigate to="/effector" replace />}
                  />
                  <Route path="/effector" element={<EffectorCarsPage />} />
                  <Route path="/zustand" element={<ZustandCarsPage />} />
                  <Route path="/mobx" element={<MobxCarsPage />} />
                  <Route path="/react-query" element={<ReactQueryCarsPage />} />
                  <Route
                    path="/react-query-fsd"
                    element={
                      <DataSourcePage component={ReactQueryFsdCarsPage} />
                    }
                  />
                  <Route
                    path="/react-query-atomic-design"
                    element={
                      <DataSourcePage
                        component={ReactQueryAtomicDesignCarsPage}
                      />
                    }
                  />
                  <Route
                    path="/react-query-clean-architecture"
                    element={
                      <DataSourcePage
                        component={ReactQueryCleanArchitectureCarsPage}
                      />
                    }
                  />
                  <Route
                    path="/react-query-ddd"
                    element={
                      <DataSourcePage component={ReactQueryDddCarsPage} />
                    }
                  />
                  <Route
                    path="/react-query-vertical-slice-architecture"
                    element={
                      <DataSourcePage
                        component={ReactQueryVerticalSliceCarsPage}
                      />
                    }
                  />
                  <Route
                    path="/react-query-mvvm"
                    element={
                      <DataSourcePage component={ReactQueryMvvmCarsPage} />
                    }
                  />
                  <Route
                    path="/react-query-hexagonal-architecture"
                    element={
                      <DataSourcePage component={ReactQueryHexagonalCarsPage} />
                    }
                  />
                  <Route
                    path="/zustand-fsd"
                    element={<DataSourcePage component={ZustandFsdCarsPage} />}
                  />
                  <Route
                    path="/zustand-atomic-design"
                    element={
                      <DataSourcePage component={ZustandAtomicDesignCarsPage} />
                    }
                  />
                  <Route
                    path="/zustand-clean-architecture"
                    element={
                      <DataSourcePage
                        component={ZustandCleanArchitectureCarsPage}
                      />
                    }
                  />
                  <Route
                    path="/zustand-ddd"
                    element={<DataSourcePage component={ZustandDddCarsPage} />}
                  />
                  <Route
                    path="/zustand-vertical-slice-architecture"
                    element={
                      <DataSourcePage
                        component={ZustandVerticalSliceCarsPage}
                      />
                    }
                  />
                  <Route
                    path="/zustand-mvvm"
                    element={<DataSourcePage component={ZustandMvvmCarsPage} />}
                  />
                  <Route
                    path="/zustand-hexagonal-architecture"
                    element={
                      <DataSourcePage component={ZustandHexagonalCarsPage} />
                    }
                  />
                  <Route
                    path="/effector-fsd"
                    element={<DataSourcePage component={EffectorFsdCarsPage} />}
                  />
                  <Route
                    path="/effector-atomic-design"
                    element={
                      <DataSourcePage
                        component={EffectorAtomicDesignCarsPage}
                      />
                    }
                  />
                  <Route
                    path="/effector-clean-architecture"
                    element={
                      <DataSourcePage
                        component={EffectorCleanArchitectureCarsPage}
                      />
                    }
                  />
                  <Route
                    path="/effector-ddd"
                    element={<DataSourcePage component={EffectorDddCarsPage} />}
                  />
                  <Route
                    path="/effector-vertical-slice-architecture"
                    element={
                      <DataSourcePage
                        component={EffectorVerticalSliceCarsPage}
                      />
                    }
                  />
                  <Route
                    path="/effector-mvvm"
                    element={
                      <DataSourcePage component={EffectorMvvmCarsPage} />
                    }
                  />
                  <Route
                    path="/effector-hexagonal-architecture"
                    element={
                      <DataSourcePage component={EffectorHexagonalCarsPage} />
                    }
                  />
                  <Route
                    path="/mobx-fsd"
                    element={<DataSourcePage component={MobxFsdCarsPage} />}
                  />
                  <Route
                    path="/mobx-atomic-design"
                    element={
                      <DataSourcePage component={MobxAtomicDesignCarsPage} />
                    }
                  />
                  <Route
                    path="/mobx-clean-architecture"
                    element={
                      <DataSourcePage
                        component={MobxCleanArchitectureCarsPage}
                      />
                    }
                  />
                  <Route
                    path="/mobx-ddd"
                    element={<DataSourcePage component={MobxDddCarsPage} />}
                  />
                  <Route
                    path="/mobx-vertical-slice-architecture"
                    element={
                      <DataSourcePage component={MobxVerticalSliceCarsPage} />
                    }
                  />
                  <Route
                    path="/mobx-mvvm"
                    element={<DataSourcePage component={MobxMvvmCarsPage} />}
                  />
                  <Route
                    path="/mobx-hexagonal-architecture"
                    element={
                      <DataSourcePage component={MobxHexagonalCarsPage} />
                    }
                  />
                  <Route
                    path="/jotai-fsd"
                    element={<DataSourcePage component={JotaiFsdCarsPage} />}
                  />
                  <Route
                    path="/jotai-atomic-design"
                    element={
                      <DataSourcePage component={JotaiAtomicDesignCarsPage} />
                    }
                  />
                  <Route
                    path="/jotai-clean-architecture"
                    element={
                      <DataSourcePage
                        component={JotaiCleanArchitectureCarsPage}
                      />
                    }
                  />
                  <Route
                    path="/jotai-ddd"
                    element={<DataSourcePage component={JotaiDddCarsPage} />}
                  />
                  <Route
                    path="/jotai-vertical-slice-architecture"
                    element={
                      <DataSourcePage component={JotaiVerticalSliceCarsPage} />
                    }
                  />
                  <Route
                    path="/jotai-mvvm"
                    element={<DataSourcePage component={JotaiMvvmCarsPage} />}
                  />
                  <Route
                    path="/jotai-hexagonal-architecture"
                    element={
                      <DataSourcePage component={JotaiHexagonalCarsPage} />
                    }
                  />
                  <Route
                    path="/rxjs-fsd"
                    element={<DataSourcePage component={RxjsFsdCarsPage} />}
                  />
                  <Route
                    path="/rxjs-atomic-design"
                    element={
                      <DataSourcePage component={RxjsAtomicDesignCarsPage} />
                    }
                  />
                  <Route
                    path="/rxjs-clean-architecture"
                    element={
                      <DataSourcePage
                        component={RxjsCleanArchitectureCarsPage}
                      />
                    }
                  />
                  <Route
                    path="/rxjs-ddd"
                    element={<DataSourcePage component={RxjsDddCarsPage} />}
                  />
                  <Route
                    path="/rxjs-vertical-slice-architecture"
                    element={
                      <DataSourcePage component={RxjsVerticalSliceCarsPage} />
                    }
                  />
                  <Route
                    path="/rxjs-mvvm"
                    element={<DataSourcePage component={RxjsMvvmCarsPage} />}
                  />
                  <Route
                    path="/rxjs-hexagonal-architecture"
                    element={
                      <DataSourcePage component={RxjsHexagonalCarsPage} />
                    }
                  />
                  <Route
                    path="/reatom-fsd"
                    element={<DataSourcePage component={ReatomFsdCarsPage} />}
                  />
                  <Route
                    path="/reatom-atomic-design"
                    element={
                      <DataSourcePage component={ReatomAtomicDesignCarsPage} />
                    }
                  />
                  <Route
                    path="/reatom-clean-architecture"
                    element={
                      <DataSourcePage
                        component={ReatomCleanArchitectureCarsPage}
                      />
                    }
                  />
                  <Route
                    path="/reatom-ddd"
                    element={<DataSourcePage component={ReatomDddCarsPage} />}
                  />
                  <Route
                    path="/reatom-vertical-slice-architecture"
                    element={
                      <DataSourcePage component={ReatomVerticalSliceCarsPage} />
                    }
                  />
                  <Route
                    path="/reatom-mvvm"
                    element={<DataSourcePage component={ReatomMvvmCarsPage} />}
                  />
                  <Route
                    path="/reatom-hexagonal-architecture"
                    element={
                      <DataSourcePage component={ReatomHexagonalCarsPage} />
                    }
                  />
                  <Route
                    path="/xstate-fsd"
                    element={<DataSourcePage component={XstateFsdCarsPage} />}
                  />
                  <Route
                    path="/xstate-atomic-design"
                    element={
                      <DataSourcePage component={XstateAtomicDesignCarsPage} />
                    }
                  />
                  <Route
                    path="/xstate-clean-architecture"
                    element={
                      <DataSourcePage
                        component={XstateCleanArchitectureCarsPage}
                      />
                    }
                  />
                  <Route
                    path="/xstate-ddd"
                    element={<DataSourcePage component={XstateDddCarsPage} />}
                  />
                  <Route
                    path="/xstate-vertical-slice-architecture"
                    element={
                      <DataSourcePage component={XstateVerticalSliceCarsPage} />
                    }
                  />
                  <Route
                    path="/xstate-mvvm"
                    element={<DataSourcePage component={XstateMvvmCarsPage} />}
                  />
                  <Route
                    path="/xstate-hexagonal-architecture"
                    element={
                      <DataSourcePage component={XstateHexagonalCarsPage} />
                    }
                  />
                  <Route path="/rxjs" element={<RxjsCarsPage />} />
                  <Route path="/reatom" element={<ReatomCarsPage />} />
                  <Route path="/xstate" element={<XstateCarsPage />} />
                  <Route path="/jotai" element={<JotaiCarsPage />} />
                  <Route path="/empty" element={<EmptyPage />} />
                  <Route
                    path="/effector-dynamic-models"
                    element={<EffectorDynamicCarsPage />}
                  />
                  <Route
                    path="/zustand-dynamic-models"
                    element={<ZustandDynamicCarsPage />}
                  />
                  <Route
                    path="/mobx-dynamic-models"
                    element={<MobxDynamicCarsPage />}
                  />
                  <Route
                    path="/rxjs-dynamic-models"
                    element={<RxjsDynamicCarsPage />}
                  />
                  <Route
                    path="/reatom-dynamic-models"
                    element={<ReatomDynamicCarsPage />}
                  />
                  <Route
                    path="/xstate-dynamic-models"
                    element={<XstateDynamicCarsPage />}
                  />
                  <Route
                    path="/jotai-dynamic-models"
                    element={<JotaiDynamicCarsPage />}
                  />
                  <Route
                    path="/effector-page-model"
                    element={<EffectorPageModelCarsPage />}
                  />
                  <Route
                    path="/mobx-page-model"
                    element={<MobxPageModelCarsPage />}
                  />
                  <Route
                    path="/wrong-way/:variant"
                    element={<WrongWayRoute />}
                  />
                  <Route
                    path="*"
                    element={<Navigate to="/effector" replace />}
                  />
                </Routes>
              </main>
            </div>
          </DataSourceModeProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </reatomContext.Provider>
  );
}
