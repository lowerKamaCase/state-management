import { useDataSourceMode } from '../data-source-mode/DataSourceMode';
import {
  carRepository as httpCarRepository,
  preparationTaskRepository as httpPreparationTaskRepository,
} from './infrastructure/http/repositories';
import {
  carRepository as indexedDbCarRepository,
  preparationTaskRepository as indexedDbPreparationTaskRepository,
} from './infrastructure/indexed-db/repositories';
import { CarsPage as Page } from './presentation/ui/CarsPage';

export function CarsPage() {
  const { mode } = useDataSourceMode();
  const carRepository =
    mode === 'http' ? httpCarRepository : indexedDbCarRepository;
  const preparationTaskRepository =
    mode === 'http'
      ? httpPreparationTaskRepository
      : indexedDbPreparationTaskRepository;

  return (
    <Page
      source={mode}
      carRepository={carRepository}
      preparationTaskRepository={preparationTaskRepository}
    />
  );
}
