import { useMemo } from 'react';
import { useDataSourceMode } from '../data-source-mode/DataSourceMode';
import {
  httpCars,
  httpCatalog,
  httpTasks,
} from './adapters/driven/http/repositories';
import {
  indexedDbCars,
  indexedDbCatalog,
  indexedDbTasks,
} from './adapters/driven/indexed-db/repositories';
import { CarsPage as ReactQueryCarsPage } from './adapters/driving/react-query/ui/CarsPage';
import { createCarsApplication } from './hexagon/application/createCarsApplication';

export function CarsPage() {
  const { mode } = useDataSourceMode();
  const application = useMemo(() => {
    return createCarsApplication(
      mode === 'http'
        ? { catalog: httpCatalog, cars: httpCars, tasks: httpTasks }
        : {
            catalog: indexedDbCatalog,
            cars: indexedDbCars,
            tasks: indexedDbTasks,
          },
    );
  }, [mode]);

  return (
    <ReactQueryCarsPage
      browsing={application.browsing}
      editing={application.editing}
      preparing={application.preparing}
      source={mode}
    />
  );
}
